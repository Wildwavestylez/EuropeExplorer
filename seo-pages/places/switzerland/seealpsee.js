import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/seealpsee'
const DESTINATION_ID = 'ch-seealpsee'
const CENTER = { lat: '47.2680', lon: '9.4000', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/20200612-seealpsee.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:20200612-seealpsee.jpg',
  author: 'Mc6300',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5568,
  height: 3712
}
const COUNTRY = { cs: 'Švýcarsko', de: 'Schweiz', en: 'Switzerland', es: 'Suiza', fr: 'Suisse', it: 'Svizzera', nl: 'Zwitserland' }
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "title": "Seealpsee – horské jezero v srdci Alpsteinu | Europe Explorer",
    "description": "Objevte Seealpsee v Appenzell Innerrhoden: alpské jezero, pěší okruh z Wasserauenu, horské chaty a kapli Bruder Klaus.",
    "h1": "Seealpsee",
    "kicker": "Alpské jezero pod strmými štíty Alpsteinu",
    "lead": "Vysoko v pohoří Alpstein leží Seealpsee, horské jezero obklopené loukami, skalními stěnami a tradičními chatami. Už samotná cesta z Wasserauenu promění výlet z údolní procházky v opravdovou alpskou túru.",
    "support": "Na mapě Europe Exploreru najdete jezero, okolní stezky i výchozí místo túry ve Wasserauenu.",
    "cta": "Najít Seealpsee na mapě",
    "storyTitle": "Jezero, ke kterému vede cesta přes alpské louky",
    "factLabel": "Věděli jste?",
    "fact": "Okružní túra z Wasserauenu měří 7,34 km, má převýšení 377 metrů a trvá přibližně 2,5 hodiny; značení SAC ji hodnotí jako lehkou trasu T2.",
    "imageAlt": "Hladina Seealpsee s odrazem horských svahů v Alpsteinu",
    "back": "Zpět na průvodce Švýcarskem",
    "story": "Seealpsee leží v pohoří Alpstein v kantonu Appenzell Innerrhoden, asi 1 143 metrů nad mořem. Výchozím bodem bývá Wasserauen, odkud trasa vede podél potoka, lesem Hüttentobel a přes horské louky. Cesta se otevře do alpského panoramatu a nakonec přivede k hladině sevřené strmými svahy. Oficiální okruh měří 7,34 kilometru, překonává 377 výškových metrů a zabere přibližně dvě a půl hodiny; je hodnocen jako lehká túra T2. Podél břehu stojí horské chaty a dvě hostinská zařízení. Na poloostrově v řídkém lese najdete kapli Bruder Klaus, vysvěcenou roku 1967. Jezero bývá prvním zastavením túry mezi třemi alpsteinskými jezery, ale zaslouží si i vlastní pomalý okruh. Seealpsee spojuje klid vodní hladiny s opravdovou horskou cestou."
  },
  "de": {
    "locale": "de_CH",
    "title": "Seealpsee – Bergsee im Herzen des Alpsteins | Europe Explorer",
    "description": "Entdecke den Seealpsee in Appenzell Innerrhoden: Bergsee, Rundwanderweg ab Wasserauen, Berggasthäuser und Bruder-Klaus-Kapelle.",
    "h1": "Seealpsee",
    "kicker": "Ein Alpensee unter den steilen Gipfeln des Alpsteins",
    "lead": "Hoch im Alpstein liegt der Seealpsee, umgeben von Bergwiesen, Felswänden und traditionellen Hütten. Schon der Weg ab Wasserauen führt aus dem Tal in eine echte alpine Landschaft.",
    "support": "Auf der Europe-Explorer-Karte findest du den See, die umliegenden Wanderwege und den Ausgangspunkt in Wasserauen.",
    "cta": "Seealpsee auf der Karte finden",
    "storyTitle": "Ein Bergsee, zu dem der Weg über alpine Wiesen führt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Rundwanderung ab Wasserauen ist 7,34 km lang, hat 377 Höhenmeter und dauert etwa 2,5 Stunden; nach SAC gilt sie als leichte Tour T2.",
    "imageAlt": "Seealpsee mit Spiegelungen der Bergflanken im Alpstein",
    "back": "Zurück zum Schweiz-Reiseführer",
    "story": "Der Seealpsee liegt im Alpstein im Kanton Appenzell Innerrhoden auf etwa 1.143 Metern Höhe. Meist beginnt die Wanderung in Wasserauen; der Weg führt am Bach entlang, durch den Wald Hüttentobel und über alpine Wiesen. Die Landschaft öffnet sich zu einem Bergpanorama, bevor der See zwischen steilen Hängen erscheint. Die offizielle Rundtour ist 7,34 Kilometer lang, überwindet 377 Höhenmeter und dauert zweieinhalb Stunden; sie gilt als leichte Bergwanderung T2. Am Ufer stehen Alphütten und zwei Berggasthäuser. Auf einer kleinen Landzunge im lichten Wald befindet sich die Bruder-Klaus-Kapelle, die 1967 eingeweiht wurde. Auf der Dreiseenwanderung ist der Seealpsee oft der erste See, doch auch ein Rundgang lohnt sich. Wasser, Wiesen und Felswände machen ihn zu einem ruhigen Ziel im Alpstein."
  },
  "en": {
    "locale": "en_CH",
    "title": "Seealpsee – Alpine Lake in the Heart of the Alpstein | Europe Explorer",
    "description": "Discover Seealpsee in Appenzell Innerrhoden: an alpine lake, a circular hike from Wasserauen, mountain inns and the Bruder Klaus chapel.",
    "h1": "Seealpsee",
    "kicker": "An alpine lake beneath the steep Alpstein peaks",
    "lead": "High in the Alpstein range, Seealpsee rests among mountain meadows, dramatic rock walls and traditional alpine huts. The walk from Wasserauen is part of the experience, gradually leaving the valley for a true mountain setting.",
    "support": "Explore the lake, surrounding trails and the Wasserauen hiking starting point on the Europe Explorer map.",
    "cta": "Find Seealpsee on the map",
    "storyTitle": "A mountain lake reached through alpine meadows",
    "factLabel": "Did you know?",
    "fact": "The circular walk from Wasserauen is 7.34 km with 377 metres of ascent and takes about 2.5 hours; the SAC rates it an easy T2 hike.",
    "imageAlt": "Seealpsee reflecting the mountain slopes of the Alpstein range",
    "back": "Back to the Switzerland guide",
    "story": "Seealpsee lies in the Alpstein range of Appenzell Innerrhoden at around 1,143 metres above sea level. Most walks begin in Wasserauen, following a stream, passing through Hüttentobel forest and crossing alpine meadows. The path opens onto mountain views before the lake appears beneath steep slopes. The official circular route is 7.34 kilometres long, gains 377 metres and takes about two and a half hours; it is rated an easy T2 mountain hike. Alpine huts and two mountain inns line the shore. On a wooded peninsula stands the Bruder Klaus chapel, consecrated in 1967. Seealpsee is often the first lake on the Alpstein Three-Lake Hike, but it also rewards visitors with a relaxed circuit of its own. Clear water, grassy banks and dramatic rock walls make this a peaceful alpine destination."
  },
  "es": {
    "locale": "es_CH",
    "title": "Seealpsee – lago alpino en el corazón del Alpstein | Europe Explorer",
    "description": "Descubre Seealpsee en Appenzell Innerrhoden: lago alpino, ruta circular desde Wasserauen, posadas de montaña y capilla Bruder Klaus.",
    "h1": "Seealpsee",
    "kicker": "Un lago alpino bajo las escarpadas cumbres del Alpstein",
    "lead": "En lo alto del macizo del Alpstein se encuentra Seealpsee, rodeado de prados alpinos, paredes rocosas y cabañas tradicionales. El camino desde Wasserauen forma parte de la experiencia y conduce desde el valle a un auténtico paisaje de montaña.",
    "support": "Explora en el mapa de Europe Explorer el lago, los senderos cercanos y el punto de partida en Wasserauen.",
    "cta": "Encontrar Seealpsee en el mapa",
    "storyTitle": "Un lago de montaña al que se llega entre prados alpinos",
    "factLabel": "¿Sabías que…?",
    "fact": "La ruta circular desde Wasserauen tiene 7,34 km, 377 metros de ascenso y dura unas 2,5 horas; la escala SAC la considera una caminata fácil T2.",
    "imageAlt": "Seealpsee refleja las laderas montañosas del macizo del Alpstein",
    "back": "Volver a la guía de Suiza",
    "story": "Seealpsee se encuentra en el macizo del Alpstein, en Appenzell Innerrhoden, a unos 1.143 metros de altitud. La mayoría de las excursiones comienzan en Wasserauen y siguen un arroyo, atraviesan el bosque de Hüttentobel y cruzan prados alpinos. El paisaje se abre hacia las montañas hasta que aparece el lago, rodeado de laderas escarpadas. La ruta circular tiene 7,34 kilómetros, salva 377 metros de desnivel y dura unas dos horas y media; está clasificada como caminata alpina fácil T2. Junto a la orilla hay cabañas y posadas. En una península de bosque claro se encuentra la capilla Bruder Klaus, consagrada en 1967. Seealpsee suele ser el primero de los tres lagos de la ruta Dreiseenwanderung, aunque también merece una vuelta tranquila. Sus aguas claras ofrecen una experiencia alpina serena."
  },
  "fr": {
    "locale": "fr_CH",
    "title": "Seealpsee – lac alpin au cœur de l’Alpstein | Europe Explorer",
    "description": "Découvrez le Seealpsee en Appenzell Rhodes-Intérieures : lac alpin, boucle de randonnée depuis Wasserauen, auberges et chapelle Bruder Klaus.",
    "h1": "Seealpsee",
    "kicker": "Un lac alpin au pied des sommets abrupts de l’Alpstein",
    "lead": "Dans les hauteurs de l’Alpstein, le Seealpsee repose entre prairies alpines, parois rocheuses et chalets traditionnels. Le chemin depuis Wasserauen fait partie du voyage et mène progressivement de la vallée à un véritable paysage de montagne.",
    "support": "Explorez sur la carte Europe Explorer le lac, les sentiers alentour et le départ de randonnée à Wasserauen.",
    "cta": "Trouver le Seealpsee sur la carte",
    "storyTitle": "Un lac de montagne accessible par les prairies alpines",
    "factLabel": "Le saviez-vous ?",
    "fact": "La boucle depuis Wasserauen fait 7,34 km, compte 377 mètres de dénivelé positif et dure environ 2 h 30 ; l’échelle SAC la classe en randonnée facile T2.",
    "imageAlt": "Le Seealpsee reflète les versants montagneux de l’Alpstein",
    "back": "Retour au guide de la Suisse",
    "story": "Le Seealpsee se trouve dans le massif de l’Alpstein, en Appenzell Rhodes-Intérieures, à environ 1 143 mètres d’altitude. Le sentier depuis Wasserauen suit un ruisseau, traverse Hüttentobel et des prairies alpines. Le paysage s’ouvre sur les montagnes avant que le lac apparaisse au pied de pentes abruptes. Le circuit mesure 7,34 kilomètres, présente 377 mètres de dénivelé et dure environ deux heures et demie ; il est classé randonnée de montagne facile T2. Des chalets et deux auberges se trouvent près de la rive. Sur une presqu’île boisée se trouve la chapelle Bruder Klaus, consacrée en 1967. Le Seealpsee est souvent le premier lac de la randonnée des trois lacs de l’Alpstein, mais il mérite aussi une boucle. L’eau claire et les parois rocheuses composent un paysage paisible."
  },
  "it": {
    "locale": "it_CH",
    "title": "Seealpsee – lago alpino nel cuore dell’Alpstein | Europe Explorer",
    "description": "Scopri il Seealpsee in Appenzello Interno: lago alpino, percorso circolare da Wasserauen, locande di montagna e cappella Bruder Klaus.",
    "h1": "Seealpsee",
    "kicker": "Un lago alpino sotto le ripide cime dell’Alpstein",
    "lead": "In alto nel massiccio dell’Alpstein si trova il Seealpsee, circondato da prati alpini, pareti rocciose e baite tradizionali. Il sentiero da Wasserauen è parte dell’esperienza e conduce gradualmente dalla valle a un autentico paesaggio montano.",
    "support": "Esplora sulla mappa Europe Explorer il lago, i sentieri circostanti e il punto di partenza a Wasserauen.",
    "cta": "Trova Seealpsee sulla mappa",
    "storyTitle": "Un lago di montagna raggiunto attraverso i prati alpini",
    "factLabel": "Lo sapevi?",
    "fact": "Il percorso circolare da Wasserauen è lungo 7,34 km, con 377 metri di salita e dura circa 2,5 ore; la scala SAC lo classifica come facile T2.",
    "imageAlt": "Il Seealpsee riflette i versanti montuosi dell’Alpstein",
    "back": "Torna alla guida della Svizzera",
    "story": "Il Seealpsee si trova nel massiccio dell’Alpstein, nel cantone di Appenzello Interno, a circa 1.143 metri di altitudine. La maggior parte delle escursioni parte da Wasserauen, segue un torrente, attraversa il bosco di Hüttentobel e passa tra prati alpini. Il panorama si apre sulle montagne, fino a rivelare il lago incastonato sotto ripidi pendii. Il percorso circolare misura 7,34 chilometri, supera 377 metri di dislivello e richiede circa due ore e mezza; è classificato come facile escursione alpina T2. Lungo le rive si trovano baite e locande. Su una penisola nel bosco rado sorge la cappella Bruder Klaus, consacrata nel 1967. Il Seealpsee è spesso il primo lago dell’itinerario dei tre laghi dell’Alpstein, ma merita anche un giro. Acque limpide e pareti rocciose creano un paesaggio sereno."
  },
  "nl": {
    "locale": "nl_CH",
    "title": "Seealpsee – bergmeer in het hart van de Alpstein | Europe Explorer",
    "description": "Ontdek Seealpsee in Appenzell Innerrhoden: een bergmeer, rondwandeling vanaf Wasserauen, bergherbergen en de Bruder-Klauskapel.",
    "h1": "Seealpsee",
    "kicker": "Een bergmeer onder de steile toppen van de Alpstein",
    "lead": "Hoog in het Alpsteinmassief ligt Seealpsee, omringd door alpenweiden, rotswanden en traditionele berghutten. De wandeling vanuit Wasserauen hoort bij de ervaring en voert geleidelijk vanuit het dal naar een echt berglandschap.",
    "support": "Verken op de Europe Explorer-kaart het meer, de wandelpaden en het startpunt in Wasserauen.",
    "cta": "Seealpsee op de kaart vinden",
    "storyTitle": "Een bergmeer bereikbaar via alpenweiden",
    "factLabel": "Wist je dat?",
    "fact": "De rondwandeling vanaf Wasserauen is 7,34 km lang, stijgt 377 meter en duurt ongeveer 2,5 uur; de SAC-classificatie noemt het een gemakkelijke T2-bergtour.",
    "imageAlt": "Seealpsee weerspiegelt de berghellingen van het Alpsteinmassief",
    "back": "Terug naar de Zwitserlandgids",
    "story": "De Seealpsee ligt in het Alpsteinmassief in Appenzell Innerrhoden, op ongeveer 1.143 meter hoogte. De meeste wandelingen beginnen in Wasserauen en volgen een beek, gaan door het bos Hüttentobel en steken alpenweiden over. Het uitzicht opent zich naar de bergen, tot het meer verschijnt onder steile hellingen. De rondwandeling is 7,34 kilometer lang, overbrugt 377 hoogtemeters en duurt ongeveer tweeënhalf uur; de route geldt als een gemakkelijke T2-bergtour. Langs de oever staan alpenhutten en bergherbergen. Op een bebost schiereiland staat de Bruder-Klauskapel, ingewijd in 1967. Seealpsee is vaak het eerste meer van de Drei-Seen-Wanderung door de Alpstein, maar ook een rustige eigen rondwandeling is de moeite waard. Het heldere water en de rotswanden geven het meer een serene alpine sfeer."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Seealpsee</span></nav>'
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
      '@type': 'Place',
      name: 'Seealpsee',
      alternateName: ['Seealp Lake', 'Lago Seealp', 'Lac Seealpsee'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Appenzell Innerrhoden, Switzerland' },
      geo: { '@type': 'GeoCoordinates', latitude: 47.2680, longitude: 9.4000 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.appenzell.ch/en',
        'https://www.appenzell.ch/en/service/tour-pdf.html?tx_wstourismus_tourismus%5Btour%5D=39',
        'https://www.appenzell.ch/en/alpstein/hiking/hiking-tour-suggestions.html',
        'https://www.appenzell.ch/en/summer/hiking.html',
        'https://www.appenzell.ch/en/alpstein/hiking/hiking-tour-suggestions.html',
        'https://commons.wikimedia.org/wiki/File:20200612-seealpsee.jpg'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Seealpsee', item: canonical }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1405" height="703" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
