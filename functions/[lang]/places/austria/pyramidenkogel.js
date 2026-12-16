import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/pyramidenkogel'
const DESTINATION_ID = 'at-pyramidenkogel'
const CENTER = { lat: '46.609010', lon: '14.144940', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_%28b%29.JPG/3840px-Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_%28b%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Keutschach_am_See_-_Aussichtsturm_Pyramidenkogel_(b).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 3840,
  height: 2160
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Pyramidenkogel – dřevěná rozhledna nad Wörthersee | Europe Explorer",
    "description": "Objevte Pyramidenkogel v Korutanech: 100 metrů vysokou dřevěnou rozhlednu, panoramatické plošiny a výhled na Wörthersee i alpské vrcholy.",
    "h1": "Pyramidenkogel",
    "kicker": "Dřevěná věž nad modrou hladinou Wörthersee",
    "lead": "Na vrcholu Pyramidenkogelu se nad korutanskou krajinou zvedá spirálovitá dřevěná rozhledna. Z jejích vyhlídek se otevírá široký pohled na Wörthersee, okolní jezera i horský obzor.",
    "support": "Prohlédněte si polohu rozhledny a okolní krajinu jižních Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Pyramidenkogel na mapě",
    "storyTitle": "Sto metrů dřeva, oceli a výhledu nad Korutany",
    "story": "Pyramidenkogel leží jižně od Wörthersee v obci Keutschach am See. Na vrcholu ve výšce přibližně 851 metrů stojí od roku 2013 nová rozhledna, která nahradila starší železobetonovou věž z roku 1968. Celková výška stavby včetně antény činí přesně 100 metrů a nejvyšší vyhlídková plošina se nachází ve výšce 70,56 metru. Její výraznou siluetu tvoří šestnáct elipticky uspořádaných nosníků z lepeného modřínového dřeva, propojených ocelovými prstenci a diagonálními vzpěrami. Architekti Markus Klaura a Dietmar Kaden navrhli konstrukci, jejíž křivky připomínají pohyb spirály. Tři vyhlídkové úrovně nabízejí různé pohledy na Wörthersee, jezera v okolí a alpské hřebeny. Věž tak spojuje současnou dřevěnou architekturu s krajinou, která je sama hlavní součástí zážitku.",
    "factLabel": "Věděli jste?",
    "fact": "Věž měří 100 metrů včetně anténní špičky; nejvyšší veřejná vyhlídka leží ve výšce 70,56 metru.",
    "imageAlt": "Sto metrů vysoká dřevěná rozhledna Pyramidenkogel nad jezerem Wörthersee.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "title": "Pyramidenkogel – Holzaussichtsturm über dem Wörthersee | Europe Explorer",
    "description": "Entdecken Sie den Pyramidenkogel in Kärnten: den 100 Meter hohen hölzernen Aussichtsturm, seine Plattformen und den Blick auf den Wörthersee und die Alpen.",
    "h1": "Pyramidenkogel",
    "kicker": "Ein Turm aus Holz über dem türkisblauen Wörthersee",
    "lead": "Auf dem Gipfel des Pyramidenkogels erhebt sich ein spiralförmiger Holzturm über die Kärntner Seenlandschaft. Von seinen Plattformen reicht der Blick über den Wörthersee bis zu den Bergketten am Horizont.",
    "support": "Entdecken Sie den Standort des Aussichtsturms und die Seenlandschaft Südkärntens auf der Europe-Explorer-Karte.",
    "cta": "Pyramidenkogel auf der Karte entdecken",
    "storyTitle": "Hundert Meter Holz, Stahl und Weitblick über Kärnten",
    "story": "Der Pyramidenkogel liegt südlich des Wörthersees im Gemeindegebiet von Keutschach am See. Auf dem rund 851 Meter hohen Gipfel wurde 2013 ein neuer Aussichtsturm eröffnet, der einen älteren Stahlbetonturm aus dem Jahr 1968 ersetzte. Mit Antennenspitze erreicht das Bauwerk genau 100 Meter; die höchste Aussichtsplattform liegt auf 70,56 Metern. Seine markante Form entsteht aus sechzehn elliptisch angeordneten Leimholzstützen aus Lärche, die durch Stahlringe und diagonale Streben verbunden sind. Die Klagenfurter Architekten Markus Klaura und Dietmar Kaden entwarfen eine Konstruktion, deren Linien sich wie eine Spirale nach oben drehen. Drei Plattformen eröffnen unterschiedliche Perspektiven auf den Wörthersee, die umliegenden Seen und die Alpen. So verbindet der Turm zeitgenössischen Holzbau mit einer Landschaft, die selbst zum wichtigsten Teil des Ausblicks wird.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Turm ist einschließlich Antennenspitze genau 100 Meter hoch; die höchste öffentliche Plattform liegt auf 70,56 Metern.",
    "imageAlt": "Der 100 Meter hohe hölzerne Aussichtsturm Pyramidenkogel über dem Wörthersee.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "title": "Pyramidenkogel – wooden viewing tower above Lake Wörthersee | Europe Explorer",
    "description": "Discover Pyramidenkogel in Carinthia: its 100-metre wooden observation tower, panoramic platforms and views across Lake Wörthersee to the Alps.",
    "h1": "Pyramidenkogel",
    "kicker": "A timber landmark above the blue waters of Wörthersee",
    "lead": "A spiralling wooden tower rises from the summit of Pyramidenkogel above Carinthia’s lake country. Its viewing decks open wide views across Lake Wörthersee, neighbouring lakes and the distant Alpine skyline.",
    "support": "Explore the tower’s location and the surrounding landscape of southern Carinthia on the Europe Explorer map.",
    "cta": "Explore Pyramidenkogel on the map",
    "storyTitle": "One hundred metres of timber, steel and open views",
    "story": "Pyramidenkogel stands south of Lake Wörthersee in the municipality of Keutschach am See. A new observation tower opened on its summit in 2013, replacing an earlier reinforced-concrete structure built in 1968. The tower reaches exactly 100 metres including its antenna, while the highest viewing platform sits 70.56 metres above the ground. Its distinctive silhouette is formed by sixteen elliptically arranged laminated-larch supports, joined by steel rings and diagonal braces. Klagenfurt architects Markus Klaura and Dietmar Kaden designed a structure whose rising curves suggest a turning spiral. Three viewing levels offer changing perspectives over Wörthersee, the surrounding lakes and the Alpine ridges beyond. The result brings contemporary timber engineering into direct conversation with the landscape: the tower is striking in its own right, yet the panorama remains the central experience.",
    "factLabel": "Did you know?",
    "fact": "The tower is exactly 100 metres tall including its antenna; the highest public viewing deck is 70.56 metres above ground.",
    "imageAlt": "The 100-metre wooden Pyramidenkogel observation tower overlooking Lake Wörthersee.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "title": "Pyramidenkogel – torre panorámica de madera sobre el Wörthersee | Europe Explorer",
    "description": "Descubre Pyramidenkogel, en Carintia: su torre de observación de madera de 100 metros, las plataformas panorámicas y las vistas al Wörthersee y los Alpes.",
    "h1": "Pyramidenkogel",
    "kicker": "Una torre de madera sobre las aguas del Wörthersee",
    "lead": "En la cima de Pyramidenkogel se alza una torre de madera de líneas helicoidales sobre el paisaje lacustre de Carintia. Desde sus miradores se contempla el Wörthersee, los lagos vecinos y las montañas del horizonte.",
    "support": "Explora en el mapa de Europe Explorer la ubicación de la torre y el paisaje del sur de Carintia.",
    "cta": "Explorar Pyramidenkogel en el mapa",
    "storyTitle": "Cien metros de madera, acero y panorámicas",
    "story": "Pyramidenkogel se encuentra al sur del lago Wörthersee, en el municipio de Keutschach am See. En su cima, a unos 851 metros de altitud, se inauguró en 2013 una nueva torre panorámica que sustituyó a una estructura anterior de hormigón armado construida en 1968. La torre alcanza exactamente 100 metros incluida la antena, y su plataforma de observación más alta está a 70,56 metros. Su silueta característica se compone de dieciséis soportes elípticos de madera laminada de alerce, unidos mediante anillos de acero y diagonales. Los arquitectos Markus Klaura y Dietmar Kaden, de Klagenfurt, diseñaron una estructura cuyas líneas ascendentes recuerdan una espiral. Sus tres niveles de observación ofrecen perspectivas distintas del Wörthersee, de los lagos cercanos y de las cordilleras alpinas. La obra combina ingeniería contemporánea en madera y un paisaje que se convierte en el verdadero protagonista de la visita.",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre mide exactamente 100 metros hasta la punta de la antena; la plataforma pública más alta está a 70,56 metros.",
    "imageAlt": "La torre panorámica de madera de Pyramidenkogel, de 100 metros, sobre el lago Wörthersee.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Pyramidenkogel – tour panoramique en bois au-dessus du Wörthersee | Europe Explorer",
    "description": "Découvrez le Pyramidenkogel en Carinthie : sa tour d’observation en bois de 100 mètres, ses plateformes panoramiques et ses vues sur le Wörthersee et les Alpes.",
    "h1": "Pyramidenkogel",
    "kicker": "Une tour de bois au-dessus des eaux du Wörthersee",
    "lead": "Au sommet du Pyramidenkogel, une tour de bois aux lignes spiralées domine les lacs de Carinthie. Depuis ses plateformes, le regard embrasse le Wörthersee, les lacs voisins et les reliefs alpins à l’horizon.",
    "support": "Repérez la tour et explorez les paysages du sud de la Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer le Pyramidenkogel sur la carte",
    "storyTitle": "Cent mètres de bois, d’acier et de panorama",
    "story": "Le Pyramidenkogel se situe au sud du lac Wörthersee, sur le territoire de la commune de Keutschach am See. Au sommet, vers 851 mètres d’altitude, une nouvelle tour panoramique a été inaugurée en 2013, remplaçant une ancienne construction en béton armé datant de 1968. L’ouvrage atteint exactement 100 mètres avec son antenne ; la plateforme d’observation la plus élevée se trouve à 70,56 mètres. Sa silhouette singulière repose sur seize grands supports elliptiques en lamellé-collé de mélèze, reliés par des anneaux d’acier et des diagonales. Les architectes Markus Klaura et Dietmar Kaden, installés à Klagenfurt, ont imaginé une structure dont les lignes montent en spirale. Trois niveaux de visite offrent des perspectives différentes sur le Wörthersee, les lacs voisins et les crêtes alpines. Cette architecture contemporaine en bois dialogue ainsi avec un paysage qui demeure le cœur de l’expérience.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour atteint exactement 100 mètres avec son antenne ; la plateforme publique la plus haute se trouve à 70,56 mètres.",
    "imageAlt": "La tour panoramique en bois de 100 mètres du Pyramidenkogel dominant le lac Wörthersee.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "title": "Pyramidenkogel – torre panoramica in legno sul Wörthersee | Europe Explorer",
    "description": "Scopri il Pyramidenkogel in Carinzia: la torre panoramica in legno alta 100 metri, le piattaforme e la vista sul Wörthersee e sulle Alpi.",
    "h1": "Pyramidenkogel",
    "kicker": "Una torre di legno sopra le acque del Wörthersee",
    "lead": "Sulla cima del Pyramidenkogel si innalza una torre di legno dalle linee a spirale, sopra il paesaggio lacustre della Carinzia. Dalle piattaforme lo sguardo spazia sul Wörthersee, sui laghi vicini e sulle montagne all’orizzonte.",
    "support": "Esplora sulla mappa di Europe Explorer la posizione della torre e il paesaggio della Carinzia meridionale.",
    "cta": "Esplora il Pyramidenkogel sulla mappa",
    "storyTitle": "Cento metri di legno, acciaio e panorama",
    "story": "Il Pyramidenkogel si trova a sud del lago Wörthersee, nel territorio comunale di Keutschach am See. Sulla cima, a circa 851 metri di quota, nel 2013 è stata inaugurata una nuova torre panoramica che ha sostituito una precedente struttura in cemento armato del 1968. L’edificio raggiunge esattamente 100 metri con la punta dell’antenna, mentre la piattaforma panoramica più alta si trova a 70,56 metri. La sua silhouette distintiva è formata da sedici grandi sostegni ellittici in legno lamellare di larice, collegati da anelli d’acciaio e controventi diagonali. Gli architetti di Klagenfurt Markus Klaura e Dietmar Kaden hanno progettato una struttura le cui linee ascendenti ricordano una spirale. I tre livelli panoramici offrono prospettive diverse sul Wörthersee, sui laghi circostanti e sulle creste alpine. L’opera mette così in dialogo l’ingegneria contemporanea del legno con un paesaggio che resta il vero protagonista della visita.",
    "factLabel": "Lo sapevi?",
    "fact": "La torre è alta esattamente 100 metri con l’antenna; la piattaforma panoramica pubblica più alta si trova a 70,56 metri.",
    "imageAlt": "La torre panoramica in legno del Pyramidenkogel, alta 100 metri, sopra il lago Wörthersee.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Pyramidenkogel – houten uitkijktoren boven de Wörthersee | Europe Explorer",
    "description": "Ontdek de Pyramidenkogel in Karinthië: de 100 meter hoge houten uitkijktoren, panoramaplatforms en het uitzicht over de Wörthersee en de Alpen.",
    "h1": "Pyramidenkogel",
    "kicker": "Een houten toren boven het blauwe water van de Wörthersee",
    "lead": "Op de top van de Pyramidenkogel rijst een spiraalvormige houten toren boven het merenlandschap van Karinthië uit. Vanaf de uitkijkplatforms kijk je over de Wörthersee, omliggende meren en de Alpen aan de horizon.",
    "support": "Bekijk de ligging van de toren en het landschap van Zuid-Karinthië op de kaart van Europe Explorer.",
    "cta": "Ontdek de Pyramidenkogel op de kaart",
    "storyTitle": "Honderd meter hout, staal en weids uitzicht",
    "story": "De Pyramidenkogel ligt ten zuiden van de Wörthersee, in de gemeente Keutschach am See. Op de top, op ongeveer 851 meter hoogte, werd in 2013 een nieuwe uitkijktoren geopend. Hij verving een oudere constructie van gewapend beton uit 1968. Inclusief antenne is het bouwwerk precies 100 meter hoog; het hoogste uitkijkplatform bevindt zich op 70,56 meter. De opvallende vorm bestaat uit zestien elliptisch geplaatste steunpunten van gelamineerd larikshout, verbonden door stalen ringen en diagonale schoren. De architecten Markus Klaura en Dietmar Kaden uit Klagenfurt ontwierpen een constructie waarvan de lijnen als een spiraal omhoog draaien. De drie uitkijkniveaus bieden telkens een ander perspectief op de Wörthersee, de omliggende meren en de Alpenruggen. Zo brengt de toren moderne houtbouw samen met een landschap dat zelf het middelpunt van de ervaring blijft.",
    "factLabel": "Wist je dat?",
    "fact": "De toren is inclusief antenne precies 100 meter hoog; het hoogste openbare uitkijkplatform ligt op 70,56 meter.",
    "imageAlt": "De 100 meter hoge houten uitkijktoren Pyramidenkogel boven de Wörthersee.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].h1) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: 'Pyramidenkogel Observation Tower',
      alternateName: ['Aussichtsturm Pyramidenkogel', 'Pyramidenkogel Tower'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Keutschach am See, Carinthia, Austria' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.609010, longitude: 14.144940 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.pyramidenkogel.info/en/',
        'https://www.pyramidenkogel.info/en/viewing-tower/',
        'https://koer-kaernten.at/projekt/aussichtsturm-pyramidenkogel',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.h1, item: canonical }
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
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\\\u003c') + '</script>',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
