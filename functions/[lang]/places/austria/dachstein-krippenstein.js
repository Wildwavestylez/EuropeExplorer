import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/dachstein-krippenstein'
const DESTINATION_ID = 'at-dachstein-krippenstein'
const CENTER = { lat: '47.522861', lon: '13.690292', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Dachstein_from_Krippenstein_2018.jpg/960px-Dachstein_from_Krippenstein_2018.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Dachstein_from_Krippenstein_2018.jpg",
  "author": "Stefan Kasberger",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 720
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Dachstein Krippenstein – vápencová náhorní plošina nad Hallstattem | Europe Explorer",
    "description": "Objevte Dachstein Krippenstein nad Obertraunem: vysokohorskou krasovou krajinu, výhledy na ledovcový Dachstein a trasy po horské plošině.",
    "h1": "Dachstein Krippenstein",
    "kicker": "Vysokohorský kras nad Hallstattským jezerem",
    "lead": "Nad Obertraunem se zvedá skalnatá plošina Krippensteinu, odkud se otevírají výhledy na ledovcový masiv Dachsteinu. Je to krajina vápencových forem, horských stezek a hlubokého podzemí.",
    "support": "Na mapě Europe Exploreru prozkoumáte Krippenstein, horskou plošinu i okolní krajinu světového dědictví Hallstatt-Dachstein.",
    "cta": "Prozkoumat Dachstein Krippenstein na mapě",
    "storyTitle": "Vápencová plošina na severním okraji Dachsteinu",
    "factLabel": "Věděli jste?",
    "fact": "Horní stanice lanovky leží ve výšce 2 108 metrů; k vyhlídkové plošině 5fingers odtud vede přibližně 25minutová pěší cesta.",
    "imageAlt": "Ledovcový masiv Dachsteinu fotografovaný z horní stanice Krippensteinu",
    "back": "Zpět na Europe Explorer",
    "story": "Dachstein Krippenstein otevírá vysokohorský svět nad Obertraunem a Hallstattským jezerem. Vrcholová stanice lanovky leží ve výšce 2 108 metrů; odtud se rozkládá vápencová náhorní plošina s holými skalami, krasovými útvary a výhledy na ledovcový masiv Dachsteinu. Krippenstein není jen vyhlídkou na slavnější vrcholy: sám tvoří severní okraj horské krajiny, jejíž podzemí ukrývá rozsáhlé jeskynní systémy. Trasy vedou k plošině 5fingers i dál přes planinu směrem ke Gjaidalm a Heilbronnské okružní cestě. Krajina Hallstatt-Dachstein / Salzkammergut je od roku 1997 zapsána na seznamu UNESCO. Její výjimečnost spočívá v propojení strmých hor, krasu, ledovců a tisíciletého soužití člověka s Alpami. Krippenstein je působivou branou do tohoto horského dědictví.",
    "region": "Horní Rakousko"
  },
  "de": {
    "locale": "de_AT",
    "title": "Dachstein Krippenstein – Hochplateau über dem Hallstätter See | Europe Explorer",
    "description": "Entdecken Sie den Dachstein Krippenstein oberhalb von Obertraun: alpine Karstlandschaft, Ausblicke auf das Dachsteinmassiv und Wege über das Hochplateau.",
    "h1": "Dachstein Krippenstein",
    "kicker": "Hochalpiner Karst über dem Hallstätter See",
    "lead": "Über Obertraun erhebt sich das felsige Hochplateau des Krippensteins. Von hier reicht der Blick zum vergletscherten Dachsteinmassiv – in eine Landschaft aus Kalkstein, Bergwegen und einer faszinierenden Unterwelt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Krippenstein, das Hochplateau und die Umgebung des Welterbes Hallstatt-Dachstein.",
    "cta": "Dachstein Krippenstein auf der Karte entdecken",
    "storyTitle": "Ein Kalksteinplateau am Nordrand des Dachsteins",
    "factLabel": "Schon gewusst?",
    "fact": "Die Bergstation liegt auf 2.108 Metern; zur Aussichtsplattform 5fingers führt von dort ein etwa 25-minütiger Fußweg.",
    "imageAlt": "Vergletscherter Dachstein vom oberen Stationsbereich des Krippensteins aus gesehen",
    "back": "Zurück zu Europe Explorer",
    "story": "Dachstein Krippenstein erschließt eine hochalpine Welt oberhalb von Obertraun und dem Hallstätter See. Die Bergstation liegt auf 2.108 Metern; hier beginnt ein Kalksteinplateau mit kahlen Felsen, Karstformen und Blicken auf das vergletscherte Dachsteinmassiv. Krippenstein bildet den nördlichen Rand einer Gebirgslandschaft, deren Untergrund ausgedehnte Höhlensysteme birgt. Wanderwege führen zur Plattform 5fingers und über das Hochplateau in Richtung Gjaidalm und Heilbronner Rundwanderweg. Die Kulturlandschaft Hallstatt-Dachstein / Salzkammergut gehört seit 1997 zum UNESCO-Welterbe. Ihre Besonderheit liegt im Zusammenspiel steiler Berge, Karst, Gletscher und einer jahrtausendealten Beziehung zwischen Mensch und Alpenraum. Der Krippenstein eröffnet den Zugang zu diesem Erbe.",
    "region": "Oberösterreich"
  },
  "en": {
    "locale": "en_AT",
    "title": "Dachstein Krippenstein – a high plateau above Lake Hallstatt | Europe Explorer",
    "description": "Explore Dachstein Krippenstein above Obertraun: an alpine karst plateau, views of the glaciated Dachstein massif and trails across the high country.",
    "h1": "Dachstein Krippenstein",
    "kicker": "High-alpine karst above Lake Hallstatt",
    "lead": "Above Obertraun, the rocky plateau of Krippenstein rises towards the Dachstein massif. Its limestone formations, mountain paths and hidden cave systems reveal a striking side of the Salzkammergut Alps.",
    "support": "Explore Krippenstein, its high plateau and the surrounding Hallstatt-Dachstein World Heritage landscape on the Europe Explorer map.",
    "cta": "Explore Dachstein Krippenstein on the map",
    "storyTitle": "A limestone plateau on the northern edge of the Dachstein",
    "factLabel": "Did you know?",
    "fact": "The upper cable-car station is at 2,108 metres; the walk from there to the 5fingers viewing platform takes about 25 minutes.",
    "imageAlt": "The glaciated Dachstein massif seen from the upper station area of Krippenstein",
    "back": "Back to Europe Explorer",
    "story": "Dachstein Krippenstein opens up a high-alpine world above Obertraun and Lake Hallstatt. The cable car’s upper station stands at 2,108 metres, beside a limestone plateau of bare rock, karst formations and views of the glaciated Dachstein massif. Krippenstein forms the northern edge of a mountain landscape whose depths contain extensive cave systems. Walking routes lead to the 5fingers platform and continue across the plateau towards Gjaidalm and the Heilbronn Circular Trail. The Hallstatt-Dachstein / Salzkammergut cultural landscape has been on the UNESCO World Heritage List since 1997. Its significance lies in the meeting of mountains, karst, glaciers and a relationship between people and the Alpine environment stretching back thousands of years. Krippenstein is a gateway to this heritage.",
    "region": "Upper Austria"
  },
  "es": {
    "locale": "es_AT",
    "title": "Dachstein Krippenstein – meseta alpina sobre el lago Hallstatt | Europe Explorer",
    "description": "Descubre Dachstein Krippenstein sobre Obertraun: paisaje kárstico alpino, vistas al macizo glaciar del Dachstein y rutas por la meseta.",
    "h1": "Dachstein Krippenstein",
    "kicker": "Karst de alta montaña sobre el lago Hallstatt",
    "lead": "Sobre Obertraun se eleva la meseta rocosa de Krippenstein, con vistas al macizo glaciar del Dachstein. Sus formas calizas, senderos de montaña y cuevas revelan otra faceta de los Alpes del Salzkammergut.",
    "support": "Explora Krippenstein, su meseta y el paisaje del Patrimonio Mundial Hallstatt-Dachstein en el mapa de Europe Explorer.",
    "cta": "Explorar Dachstein Krippenstein en el mapa",
    "storyTitle": "Una meseta caliza en el extremo norte del Dachstein",
    "factLabel": "¿Sabías que…?",
    "fact": "La estación superior del teleférico está a 2.108 metros; desde allí se tarda unos 25 minutos a pie hasta la plataforma 5fingers.",
    "imageAlt": "El macizo glaciar del Dachstein visto desde la estación superior de Krippenstein",
    "back": "Volver a Europe Explorer",
    "story": "Dachstein Krippenstein abre un mundo de alta montaña sobre Obertraun y el lago Hallstatt. La estación superior del teleférico se encuentra a 2.108 metros; allí comienza una meseta caliza de roca desnuda, formas kársticas y vistas al macizo glaciar del Dachstein. Krippenstein forma el borde septentrional de un paisaje cuyo subsuelo alberga extensos sistemas de cuevas. Los senderos conducen a la plataforma 5fingers y continúan por la meseta hacia Gjaidalm y la ruta circular de Heilbronn. El paisaje cultural Hallstatt-Dachstein / Salzkammergut forma parte del Patrimonio Mundial de la UNESCO desde 1997. Su valor reside en la unión de montañas escarpadas, karst, glaciares y una relación milenaria entre las comunidades humanas y el entorno alpino.",
    "region": "Alta Austria"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Dachstein Krippenstein – un haut plateau au-dessus du lac de Hallstatt | Europe Explorer",
    "description": "Découvrez Dachstein Krippenstein au-dessus d’Obertraun : plateau karstique alpin, vues sur le massif glaciaire du Dachstein et sentiers d’altitude.",
    "h1": "Dachstein Krippenstein",
    "kicker": "Le karst alpin au-dessus du lac de Hallstatt",
    "lead": "Au-dessus d’Obertraun, le plateau rocheux de Krippenstein s’élève face au massif glaciaire du Dachstein. Reliefs calcaires, sentiers d’altitude et grottes composent un paysage saisissant des Alpes du Salzkammergut.",
    "support": "Explorez Krippenstein, son plateau et le paysage du patrimoine mondial Hallstatt-Dachstein sur la carte Europe Explorer.",
    "cta": "Explorer Dachstein Krippenstein sur la carte",
    "storyTitle": "Un plateau calcaire sur le versant nord du Dachstein",
    "factLabel": "Le saviez-vous ?",
    "fact": "La station supérieure du téléphérique se trouve à 2 108 mètres ; il faut environ 25 minutes à pied pour rejoindre la plateforme 5fingers.",
    "imageAlt": "Le massif glaciaire du Dachstein vu depuis la station supérieure de Krippenstein",
    "back": "Retour à Europe Explorer",
    "story": "Dachstein Krippenstein ouvre un univers de haute montagne au-dessus d’Obertraun et du lac de Hallstatt. La station supérieure du téléphérique se trouve à 2 108 mètres ; au-delà s’étend un plateau calcaire de rochers nus et de formes karstiques, face au massif glaciaire du Dachstein. Krippenstein forme le rebord nord d’un paysage montagnard dont le sous-sol abrite de vastes réseaux de grottes. Les sentiers mènent à la plateforme 5fingers puis traversent le plateau vers Gjaidalm et le circuit de Heilbronn. Le paysage culturel Hallstatt-Dachstein / Salzkammergut est inscrit au patrimoine mondial de l’UNESCO depuis 1997. Sa valeur tient à l’alliance des montagnes, du karst, des glaciers et d’une relation millénaire entre habitants et milieu alpin.",
    "region": "Haute-Autriche"
  },
  "it": {
    "locale": "it_AT",
    "title": "Dachstein Krippenstein – altopiano alpino sopra il lago di Hallstatt | Europe Explorer",
    "description": "Scopri Dachstein Krippenstein sopra Obertraun: altopiano carsico, vedute sul massiccio glaciale del Dachstein e sentieri d’alta quota.",
    "h1": "Dachstein Krippenstein",
    "kicker": "Il carsismo alpino sopra il lago di Hallstatt",
    "lead": "Sopra Obertraun si innalza l’altopiano roccioso del Krippenstein, affacciato sul massiccio glaciale del Dachstein. Forme calcaree, sentieri d’alta quota e grotte rivelano un volto spettacolare delle Alpi del Salzkammergut.",
    "support": "Esplora il Krippenstein, il suo altopiano e il paesaggio del Patrimonio mondiale Hallstatt-Dachstein sulla mappa Europe Explorer.",
    "cta": "Esplora Dachstein Krippenstein sulla mappa",
    "storyTitle": "Un altopiano calcareo sul margine settentrionale del Dachstein",
    "factLabel": "Lo sapevi?",
    "fact": "La stazione superiore della funivia si trova a 2.108 metri; da qui servono circa 25 minuti a piedi per raggiungere la piattaforma 5fingers.",
    "imageAlt": "Il massiccio glaciale del Dachstein visto dalla zona della stazione superiore del Krippenstein",
    "back": "Torna a Europe Explorer",
    "story": "Dachstein Krippenstein apre un mondo d’alta montagna sopra Obertraun e il lago di Hallstatt. La stazione superiore della funivia si trova a 2.108 metri; da qui si estende un altopiano calcareo tra rocce spoglie, forme carsiche e vedute sul massiccio glaciale del Dachstein. Krippenstein costituisce il margine settentrionale di un ambiente montano con estesi sistemi di grotte sotterranee. I sentieri conducono alla piattaforma 5fingers e proseguono verso Gjaidalm e il percorso circolare di Heilbronn. Il paesaggio culturale Hallstatt-Dachstein / Salzkammergut è Patrimonio mondiale UNESCO dal 1997. Il suo valore nasce dall’incontro tra montagne, fenomeni carsici, ghiacciai e un rapporto millenario tra comunità umane e ambiente alpino.",
    "region": "Alta Austria"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Dachstein Krippenstein – hoogalpien plateau boven de Hallstätter See | Europe Explorer",
    "description": "Ontdek Dachstein Krippenstein boven Obertraun: een alpien karstplateau, uitzicht op het vergletsjerde Dachsteinmassief en wandelroutes op hoogte.",
    "h1": "Dachstein Krippenstein",
    "kicker": "Hoogalpiene karst boven de Hallstätter See",
    "lead": "Boven Obertraun verheft zich het rotsachtige plateau van Krippenstein, met uitzicht op het vergletsjerde Dachsteinmassief. Kalksteenformaties, bergpaden en grotten tonen een indrukwekkende kant van de Alpen van het Salzkammergut.",
    "support": "Verken Krippenstein, het hoogplateau en het omliggende werelderfgoedlandschap Hallstatt-Dachstein op de Europe Explorer-kaart.",
    "cta": "Ontdek Dachstein Krippenstein op de kaart",
    "storyTitle": "Een kalksteenplateau aan de noordrand van de Dachstein",
    "factLabel": "Wist je dat?",
    "fact": "Het bergstation ligt op 2.108 meter; vanaf daar wandel je in ongeveer 25 minuten naar het uitzichtplatform 5fingers.",
    "imageAlt": "Het vergletsjerde Dachsteinmassief gezien vanaf het bovenste stationsgebied van Krippenstein",
    "back": "Terug naar Europe Explorer",
    "story": "Dachstein Krippenstein ontsluit een hoogalpiene wereld boven Obertraun en de Hallstätter See. Het bergstation van de kabelbaan ligt op 2.108 meter; daarachter strekt zich een kalksteenplateau uit met kale rotsen, karstvormen en uitzicht op het vergletsjerde Dachsteinmassief. Krippenstein vormt de noordrand van een berglandschap met grote grottenstelsels onder de grond. Wandelroutes voeren naar het uitzichtplatform 5fingers en lopen verder over het plateau richting Gjaidalm en de Heilbronner Rundwanderweg. Het cultuurlandschap Hallstatt-Dachstein / Salzkammergut staat sinds 1997 op de Werelderfgoedlijst van UNESCO. De bijzondere waarde ligt in de combinatie van bergen, karst, gletsjers en een duizenden jaren oude wisselwerking tussen mensen en het Alpenlandschap.",
    "region": "Opper-Oostenrijk"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(LANGS[lang].region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Dachstein Krippenstein</span></nav>'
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
      name: 'Dachstein Krippenstein',
      alternateName: ['Krippenstein', 'Dachstein-Krippenstein', 'Dachstein plateau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: COUNTRY[lang] } },
      geo: { '@type': 'GeoCoordinates', latitude: 47.522861, longitude: 13.690292 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.dachstein-salzkammergut.com/en',
        'https://dachstein.salzkammergut.at/en/visitor-information/our-world-heritage/artikel/detail/8618/obertraun-at-the-foot-of-the-krippenstein.html',
        'https://whc.unesco.org/en/list/806/',
        'https://commons.wikimedia.org/wiki/File:Dachstein_from_Krippenstein_2018.jpg'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Dachstein Krippenstein', item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="720" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
