import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gosauseen-gosaukamm'
const DESTINATION_ID = 'at-gosauseen-gosaukamm'
const CENTER = { lat: '47.532596', lon: '13.502389', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Vorderer_Gosausee_mit_Dachstein.jpg/960px-Vorderer_Gosausee_mit_Dachstein.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Vorderer_Gosausee_mit_Dachstein.jpg",
  "author": "AtterseeMM",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 640
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "h1": "Gosauseen a Gosaukamm",
    "title": "Gosauseen a Gosaukamm – horská jezera pod Dachsteinem | Europe Explorer",
    "description": "Objevte tři Gosauseen, ostrý hřeben Gosaukammu a výhledy na ledovcový Dachstein v jedné z nejpůsobivějších krajin Salzkammergutu.",
    "kicker": "Tři horská jezera pod skalní korunou Dachsteinu",
    "lead": "Na konci údolí Gosautal se zrcadlí horské stěny v jezerech, která postupně stoupají k Dachsteinu. Nad nimi se zvedá rozeklaný Gosaukamm – společná krajina vody, vápence a ledovců.",
    "support": "Prozkoumejte Vorderer Gosausee, Gosaulacke, Hinterer Gosausee i horský hřeben Gosaukamm na mapě Europe Exploreru.",
    "cta": "Prozkoumat Gosauseen a Gosaukamm na mapě",
    "storyTitle": "Jezerní řetězec pod vápencovým hřebenem",
    "factLabel": "Věděli jste?",
    "fact": "Gosaulacke není stálým jezerem: naplňuje se především při tání sněhu nebo po vydatných deštích, kdy přetéká voda z Hinterer Gosausee.",
    "imageAlt": "Vorderer Gosausee s odrazem horských stěn a výhledem do masivu Dachsteinu",
    "back": "Zpět na Europe Explorer",
    "story": "Na konci údolí Gosautal leží Gosauseen pod vápencovými stěnami Gosaukammu a ledovcovým Dachsteinem. Tři jezera mají odlišnou podobu: Vorderer Gosausee proslul odrazem hor, drobná Gosaulacke se plní hlavně při tání sněhu a silných deštích a odlehlý Hinterer Gosausee leží pod masivem Dachsteinu. Cesta od předního k zadnímu jezeru trvá přibližně hodinu a půl a míjí proměnlivou horskou tůň. Zhruba patnáct kilometrů dlouhý Gosaukamm dává údolí nezaměnitelnou siluetu. Gosau je písemně doloženo už roku 1231; dřevo z místních lesů po staletí zásobovalo solnou výrobu v Hallstattu. Dnes se zde potkává geologická paměť Alp, tradiční horské pastviny a trasy od klidné procházky po náročné túry. Proměnlivá hladina mění jejich tvář."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "h1": "Gosauseen und Gosaukamm",
    "title": "Gosauseen und Gosaukamm – Bergseen am Dachstein | Europe Explorer",
    "description": "Entdecken Sie die drei Gosauseen, den markanten Gosaukamm und den Blick auf den vergletscherten Dachstein in einer eindrucksvollen Landschaft des Salzkammerguts.",
    "kicker": "Drei Bergseen unter der Felskrone des Dachsteins",
    "lead": "Am Ende des Gosautals spiegeln sich die Bergwände in einer Kette von Seen, die zum Dachstein hinaufführt. Darüber erhebt sich der zerklüftete Gosaukamm – eine gemeinsame Landschaft aus Wasser, Kalkstein und Gletschern.",
    "support": "Entdecken Sie Vorderen Gosausee, Gosaulacke, Hinteren Gosausee und den Gosaukamm auf der Europe-Explorer-Karte.",
    "cta": "Gosauseen und Gosaukamm auf der Karte entdecken",
    "storyTitle": "Eine Seenkette unter dem Kalksteinkamm",
    "factLabel": "Schon gewusst?",
    "fact": "Die Gosaulacke ist kein dauerhaft gefüllter See: Sie entsteht vor allem während der Schneeschmelze und nach starken Regenfällen durch den Überlauf des Hinteren Gosausees.",
    "imageAlt": "Vorderer Gosausee mit Spiegelung der Bergwände und Blick zum Dachsteinmassiv",
    "back": "Zurück zu Europe Explorer",
    "story": "Am Ende des Gosautals liegen die Gosauseen vor den Kalkwänden des Gosaukamms und dem vergletscherten Dachstein. Drei Gewässer prägen die Landschaft: der Vordere Gosausee mit seinem berühmten Bergspiegel, die kleine Gosaulacke, die sich vor allem bei Schneeschmelze und starkem Regen füllt, und der abgelegene Hintere Gosausee am Dachsteinmassiv. Der Weg vom vorderen zum hinteren See dauert etwa eineinhalb Stunden. Der rund fünfzehn Kilometer lange Gosaukamm gibt dem Tal seine markante Silhouette. Gosau wurde 1231 erstmals urkundlich erwähnt; das Holz seiner Wälder war über Jahrhunderte für die Salzgewinnung in Hallstatt wichtig. Heute verbinden sich hier die Erdgeschichte der Alpen, traditionelle Almen und Wege vom gemütlichen Uferspaziergang bis zur anspruchsvollen Bergtour."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "h1": "Gosau Lakes and Gosaukamm",
    "title": "Gosau Lakes and Gosaukamm – Alpine lakes beneath the Dachstein | Europe Explorer",
    "description": "Explore the three Gosau lakes, the rugged Gosaukamm ridge and views towards the glaciated Dachstein in the Salzkammergut.",
    "kicker": "Three mountain lakes beneath the Dachstein’s rocky crown",
    "lead": "At the head of the Gosau Valley, mountain walls are reflected in a chain of lakes climbing towards the Dachstein. Above them rises the jagged Gosaukamm, bringing water, limestone and glacier scenery together.",
    "support": "Explore Vorderer Gosausee, Gosaulacke, Hinterer Gosausee and the Gosaukamm ridge on the Europe Explorer map.",
    "cta": "Explore the Gosau Lakes and Gosaukamm on the map",
    "storyTitle": "A chain of lakes beneath a limestone ridge",
    "factLabel": "Did you know?",
    "fact": "Gosaulacke is not permanently filled: it gathers water mainly during snowmelt and heavy rain, when overflow comes from Hinterer Gosausee.",
    "imageAlt": "Vorderer Gosausee reflecting the mountain walls beneath the Dachstein massif",
    "back": "Back to Europe Explorer",
    "story": "At the head of the Gosau Valley, the lakes lie beneath the limestone walls of the Gosaukamm and the glaciated Dachstein. Three waters shape the scene: Vorderer Gosausee, known for its mountain reflections; the small Gosaulacke, filled mainly by snowmelt and heavy rain; and the remote Hinterer Gosausee below the Dachstein massif. The walk between the front and rear lakes takes about an hour and a half. The Gosaukamm, a ridge roughly fifteen kilometres long, gives the valley its distinctive skyline. Gosau was first recorded in 1231, and timber from its forests supplied Hallstatt’s salt industry for centuries. Today, Alpine geology, traditional mountain pastures and routes from gentle lakeside paths to demanding hikes meet in one landscape."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "h1": "Lagos de Gosau y Gosaukamm",
    "title": "Lagos de Gosau y Gosaukamm – paisaje alpino bajo el Dachstein | Europe Explorer",
    "description": "Descubre los tres lagos de Gosau, la cresta rocosa del Gosaukamm y las vistas al Dachstein glaciar en el Salzkammergut.",
    "kicker": "Tres lagos alpinos bajo la corona rocosa del Dachstein",
    "lead": "Al final del valle de Gosau, las paredes montañosas se reflejan en una cadena de lagos que asciende hacia el Dachstein. Sobre ellos se alza el escarpado Gosaukamm, un paisaje unido por el agua, la caliza y los glaciares.",
    "support": "Explora Vorderer Gosausee, Gosaulacke, Hinterer Gosausee y la cresta del Gosaukamm en el mapa de Europe Explorer.",
    "cta": "Explorar los lagos de Gosau y Gosaukamm en el mapa",
    "storyTitle": "Una cadena de lagos bajo una cresta caliza",
    "factLabel": "¿Sabías que…?",
    "fact": "La Gosaulacke no permanece siempre llena: recibe agua sobre todo durante el deshielo y las lluvias intensas, cuando rebosa el Hinterer Gosausee.",
    "imageAlt": "Vorderer Gosausee refleja las paredes montañosas bajo el macizo del Dachstein",
    "back": "Volver a Europe Explorer",
    "story": "Al final del valle de Gosau, los lagos se extienden bajo las paredes calizas del Gosaukamm y el Dachstein glaciar. El conjunto reúne tres aguas: el Vorderer Gosausee, famoso por reflejar las montañas; la pequeña Gosaulacke, que se llena sobre todo con el deshielo y las lluvias intensas; y el remoto Hinterer Gosausee, al pie del macizo del Dachstein. El sendero entre el lago delantero y el trasero requiere cerca de una hora y media. El Gosaukamm, una cresta de unos quince kilómetros, dibuja el perfil del valle. Gosau aparece en documentos desde 1231; durante siglos, la madera de sus bosques abasteció la producción de sal de Hallstatt. Hoy conviven aquí la historia geológica alpina, los pastos tradicionales y rutas que van desde paseos junto al agua hasta exigentes excursiones de montaña."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "h1": "Lacs de Gosau et Gosaukamm",
    "title": "Lacs de Gosau et Gosaukamm – paysages alpins au pied du Dachstein | Europe Explorer",
    "description": "Découvrez les trois lacs de Gosau, la crête escarpée du Gosaukamm et les vues sur le Dachstein englacé, au cœur du Salzkammergut.",
    "kicker": "Trois lacs alpins sous la couronne rocheuse du Dachstein",
    "lead": "Au fond de la vallée de Gosau, les parois montagneuses se reflètent dans une succession de lacs qui remonte vers le Dachstein. Au-dessus se dresse le Gosaukamm, une crête déchiquetée où se rencontrent eau, calcaire et glaciers.",
    "support": "Explorez le Vorderer Gosausee, la Gosaulacke, le Hinterer Gosausee et le Gosaukamm sur la carte Europe Explorer.",
    "cta": "Explorer les lacs de Gosau et le Gosaukamm sur la carte",
    "storyTitle": "Une succession de lacs au pied d’une crête calcaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Gosaulacke n’est pas toujours remplie : elle reçoit surtout de l’eau à la fonte des neiges et après de fortes pluies, grâce au trop-plein du Hinterer Gosausee.",
    "imageAlt": "Le Vorderer Gosausee reflète les parois montagneuses sous le massif du Dachstein",
    "back": "Retour à Europe Explorer",
    "story": "Au fond de la vallée de Gosau, les lacs s’étendent au pied des parois calcaires du Gosaukamm et du Dachstein englacé. Trois eaux composent ce paysage : le Vorderer Gosausee, célèbre pour le reflet des montagnes, la petite Gosaulacke, alimentée surtout par la fonte des neiges et les fortes pluies, et le plus retiré Hinterer Gosausee, sous le massif du Dachstein. Le sentier entre les deux lacs principaux demande environ une heure et demie. Le Gosaukamm, une crête d’environ quinze kilomètres, dessine la silhouette de la vallée. Gosau est mentionné dès 1231 ; pendant des siècles, le bois de ses forêts a contribué à alimenter les salines de Hallstatt. Aujourd’hui, géologie alpine, alpages traditionnels et itinéraires faciles ou exigeants composent un même paysage."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "h1": "Laghi di Gosau e Gosaukamm",
    "title": "Laghi di Gosau e Gosaukamm – paesaggio alpino ai piedi del Dachstein | Europe Explorer",
    "description": "Scopri i tre laghi di Gosau, la cresta frastagliata del Gosaukamm e le vedute sul Dachstein glaciale nel Salzkammergut.",
    "kicker": "Tre laghi alpini sotto la corona rocciosa del Dachstein",
    "lead": "In fondo alla valle di Gosau, le pareti montuose si riflettono in una serie di laghi che sale verso il Dachstein. Sopra di essi si innalza il frastagliato Gosaukamm, un paesaggio in cui si incontrano acqua, calcare e ghiacciai.",
    "support": "Esplora il Vorderer Gosausee, la Gosaulacke, l’Hinterer Gosausee e la cresta del Gosaukamm sulla mappa di Europe Explorer.",
    "cta": "Esplora i laghi di Gosau e il Gosaukamm sulla mappa",
    "storyTitle": "Una catena di laghi sotto una cresta calcarea",
    "factLabel": "Lo sapevi?",
    "fact": "La Gosaulacke non è sempre piena: raccoglie acqua soprattutto durante il disgelo e dopo forti piogge, grazie allo sfioro dell’Hinterer Gosausee.",
    "imageAlt": "Il Vorderer Gosausee riflette le pareti montuose sotto il massiccio del Dachstein",
    "back": "Torna a Europe Explorer",
    "story": "In fondo alla valle di Gosau, i laghi si trovano ai piedi delle pareti calcaree del Gosaukamm e del Dachstein glaciale. Il gruppo comprende tre specchi d’acqua: il Vorderer Gosausee, celebre per il riflesso delle montagne, la piccola Gosaulacke, alimentata soprattutto dal disgelo e dalle piogge intense, e il più appartato Hinterer Gosausee, sotto il massiccio del Dachstein. Il sentiero tra i due laghi principali richiede circa un’ora e mezza. Il Gosaukamm, una cresta lunga circa quindici chilometri, definisce il profilo della valle. Gosau è documentata dal 1231; per secoli il legname dei suoi boschi rifornì l’industria del sale di Hallstatt. Oggi geologia alpina, alpeggi tradizionali e percorsi facili o impegnativi convivono nello stesso paesaggio."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "h1": "Gosauseen en Gosaukamm",
    "title": "Gosauseen en Gosaukamm – bergmeren onder de Dachstein | Europe Explorer",
    "description": "Ontdek de drie Gosauseen, de ruige bergkam Gosaukamm en het uitzicht op de vergletsjerde Dachstein in het Salzkammergut.",
    "kicker": "Drie bergmeren onder de rotsige kroon van de Dachstein",
    "lead": "Aan het einde van het Gosautal weerspiegelen bergwanden zich in een reeks meren die richting de Dachstein omhoog loopt. Daarboven rijst de grillige Gosaukamm op: een landschap waar water, kalksteen en gletsjers samenkomen.",
    "support": "Verken de Vorderer Gosausee, Gosaulacke, Hinterer Gosausee en de Gosaukamm op de kaart van Europe Explorer.",
    "cta": "Ontdek de Gosauseen en Gosaukamm op de kaart",
    "storyTitle": "Een keten van meren onder een kalkstenen bergkam",
    "factLabel": "Wist je dat?",
    "fact": "De Gosaulacke is niet altijd gevuld: het meertje krijgt vooral water tijdens de dooi en bij zware regen, wanneer de Hinterer Gosausee overloopt.",
    "imageAlt": "De Vorderer Gosausee weerspiegelt de bergwanden onder het Dachsteinmassief",
    "back": "Terug naar Europe Explorer",
    "story": "Aan het einde van het Gosautal liggen de meren onder de kalkwanden van de Gosaukamm en de vergletsjerde Dachstein. Drie wateren bepalen het landschap: de Vorderer Gosausee, bekend om de bergreflecties; de kleine Gosaulacke, die vooral door smeltende sneeuw en zware regen wordt gevuld; en de afgelegen Hinterer Gosausee onder het Dachsteinmassief. De wandeling tussen het voorste en achterste meer duurt ongeveer anderhalf uur. De Gosaukamm, een bergkam van circa vijftien kilometer, vormt de herkenbare horizon van het dal. Gosau werd al in 1231 schriftelijk vermeld; het hout uit de bossen was eeuwenlang belangrijk voor de zoutwinning in Hallstatt. Tegenwoordig komen alpiene geologie, traditionele alpenweiden en routes voor rustige wandelaars en ervaren bergsporters hier samen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(LANGS[lang].region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].h1) + '</span></nav>'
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
      name: 'Gosauseen a Gosaukamm',
      alternateName: ['Gosauseen', 'Gosau lakes', 'Gosaukamm', 'Vorderer Gosausee', 'Hinterer Gosausee'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: COUNTRY[lang] } },
      geo: { '@type': 'GeoCoordinates', latitude: 47.532596, longitude: 13.502389 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://dachstein.salzkammergut.at/en/informieren/unsere-seen/gosausee.html',
        'https://dachstein.salzkammergut.at/en/visitor-information/our-world-heritage/artikel/detail/8620/the-history-of-gosau-at-dachstein.html',
        'https://www.dachstein.at/en/summer/hiking-region/gosau',
        'https://commons.wikimedia.org/wiki/File:Vorderer_Gosausee_mit_Dachstein.jpg'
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
