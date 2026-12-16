import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bodental-meerauge'
const DESTINATION_ID = 'at-bodental-meerauge'
const CENTER = { lat: '46.471775', lon: '14.217741', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Ferlach_Bodental_Meerauge_20180624_03.jpg/1280px-Ferlach_Bodental_Meerauge_20180624_03.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ferlach_Bodental_Meerauge_20180624_03.jpg',
  author: 'Uoaei1',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 748
}

const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Bodental a Meerauge – ledovcové jezírko v Korutanech | Europe Explorer",
    "description": "Objevte údolí Bodental a tyrkysové jezírko Meerauge v Karavankách: ledovcový původ, místní pověst a cesta k horské louce Märchenwiese.",
    "h1": "Bodental & Meerauge",
    "kicker": "Údolí, kde zůstalo oko poslední doby ledové",
    "lead": "Vysoko v korutanských Karavankách se ukrývá údolí Bodental. Jeho ledovcové jezírko Meerauge září modrozelenou vodou a stezka pokračuje lesem až k horské louce Märchenwiese.",
    "support": "Na mapě Europe Exploreru najdete Meerauge, údolí Bodental i okolní krajinu Karavanek.",
    "cta": "Prozkoumat Bodental na mapě",
    "storyTitle": "Ledovcová prohlubeň opředená pověstí",
    "story": "Bodental je vysoko položené údolí v jižních Korutanech, sevřené lesnatými svahy Karavanek. Jeho nejznámějším místem je Meerauge, malé jezírko v prohlubni vzniklé po roztátí ledovcového mrtvého ledu. Voda leží přibližně 1 052 metrů nad mořem a její nápadné modrozelené odstíny se mění podle světla, čistoty a chemického složení. Z prameniště na dně vystupuje podzemní voda; nejde o bezednou propast, jak naznačují místní pověsti. Jedna z nich vypráví o povozu se senem a dvěma voly, kteří měli zmizet pod hladinou, zatímco jejich jho se později objevilo v Bledském jezeře za horami. Od Meerauge pokračuje nenáročná cesta pohádkovým lesem k rozlehlé Märchenwiese, horské louce pod výraznou kulisou Karavanek. Bodental tak spojuje geologickou stopu poslední doby ledové, živý folklor a klidnou krajinu, kterou lze poznávat pěšky v různých ročních obdobích. Údolí tak spojuje geologickou stopu ledové doby, místní vyprávění a nenáročné pěší objevování horské krajiny.",
    "factLabel": "Věděli jste?",
    "fact": "Meerauge leží přibližně 1 052 metrů nad mořem; jeho jezírko vzniklo po roztátí ledovcového mrtvého ledu.",
    "imageAlt": "Tyrkysová hladina ledovcového jezírka Meerauge v údolí Bodental.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "title": "Bodental und Meerauge – Naturjuwel in Kärnten | Europe Explorer",
    "description": "Entdecken Sie das Bodental und das türkisfarbene Meerauge in den Karawanken: eiszeitliche Entstehung, Sage und Wanderweg zur Märchenwiese.",
    "h1": "Bodental & Meerauge",
    "kicker": "Ein Tal mit einem Auge aus der Eiszeit",
    "lead": "Hoch in den Kärntner Karawanken liegt das stille Bodental. Sein eiszeitliches Meerauge schimmert blaugrün; ein Wanderweg führt durch den Wald weiter zur Märchenwiese.",
    "support": "Auf der Europe-Explorer-Karte finden Sie das Meerauge, das Bodental und die umliegende Karawankenlandschaft.",
    "cta": "Bodental auf der Karte entdecken",
    "storyTitle": "Eine eiszeitliche Senke voller Erzählungen",
    "story": "Das Bodental ist ein hoch gelegenes Tal in Südkärnten, eingerahmt von den bewaldeten Hängen der Karawanken. Sein bekanntester Naturpunkt ist das Meerauge: ein kleiner Teich in einer Senke, die nach dem Abschmelzen von Toteis aus der letzten Eiszeit zurückblieb. Das Wasser liegt auf etwa 1.052 Metern Seehöhe; seine auffälligen blaugrünen Töne verändern sich je nach Lichteinfall, Reinheit und chemischer Zusammensetzung. Am Grund tritt Grundwasser aus Quellen hervor. Die örtliche Sage erzählt von einem Heuwagen mit zwei Ochsen, die im Teich versunken sein sollen; Wochen später sei ihr Joch im Bleder See jenseits der Berge aufgetaucht. Vom Meerauge führt ein leichter Weg durch einen märchenhaften Wald zur weiten Märchenwiese, einer Almwiese vor der eindrucksvollen Kulisse der Karawanken. Das Bodental verbindet damit eine sichtbare Spur der letzten Eiszeit, lebendige Erzähltradition und eine stille Berglandschaft, die zu Spaziergängen zu verschiedenen Jahreszeiten einlädt.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Meerauge liegt auf etwa 1.052 Metern Seehöhe und entstand nach dem Abschmelzen von Toteis.",
    "imageAlt": "Türkis schimmernder Teich des Meerauges im Bodental.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "title": "Bodental and the Meerauge – a glacial gem in Carinthia | Europe Explorer",
    "description": "Discover Bodental valley and the turquoise Meerauge in the Karawanks, shaped by Ice Age glaciers and linked to local folklore and the Märchenwiese meadow.",
    "h1": "Bodental & Meerauge",
    "kicker": "A valley with an eye from the Ice Age",
    "lead": "High in Carinthia’s Karawanks, the quiet Bodental valley shelters the Meerauge, a turquoise glacial pond. A gentle trail continues through woodland to the Märchenwiese meadow.",
    "support": "Explore the Meerauge, Bodental valley and the surrounding Karawanks on the Europe Explorer map.",
    "cta": "Explore Bodental on the map",
    "storyTitle": "A glacial hollow surrounded by legend",
    "story": "Bodental is a high valley in southern Carinthia, framed by the forested slopes of the Karawanks. Its best-known natural feature is the Meerauge, a small pond occupying a hollow left behind when buried glacial ice melted at the end of the last Ice Age. The water lies at about 1,052 metres above sea level, and its striking blue-green shades shift with the light, clarity and mineral conditions. Springs feed the pool from below. Local folklore gives it a more mysterious origin: a hay wagon and two oxen were said to have vanished beneath the surface, with their yoke later found in Lake Bled on the far side of the mountains. From the Meerauge, an easy path continues through a woodland often called the fairy-tale forest to the broad Märchenwiese meadow, set against the dramatic outline of the Karawanks. The valley brings together a visible trace of glacial history, a living local legend and a peaceful alpine landscape. Walking routes make it rewarding in different seasons, while the open meadow offers a striking contrast to the dark forest and the turquoise pool.",
    "factLabel": "Did you know?",
    "fact": "The Meerauge sits at about 1,052 metres above sea level in a hollow left by melting glacial dead ice.",
    "imageAlt": "Turquoise water of the glacial Meerauge pond in Bodental valley.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "title": "Bodental y Meerauge – un tesoro glaciar de Carintia | Europe Explorer",
    "description": "Descubra el valle de Bodental y la laguna turquesa Meerauge en los Karawanken, modelada por los glaciares y rodeada de leyendas locales.",
    "h1": "Bodental & Meerauge",
    "kicker": "Un valle con un ojo de la era glacial",
    "lead": "En lo alto de los Karawanken de Carintia se esconde el tranquilo valle de Bodental. Su laguna glaciar Meerauge brilla en tonos turquesa y un sendero llega hasta la pradera Märchenwiese.",
    "support": "Explore en el mapa de Europe Explorer el Meerauge, el valle de Bodental y los paisajes de los Karawanken.",
    "cta": "Explorar Bodental en el mapa",
    "storyTitle": "Una huella glaciar rodeada de leyendas",
    "story": "Bodental es un valle elevado del sur de Carintia, enmarcado por las laderas boscosas de los Karawanken. Su rincón natural más conocido es el Meerauge, una pequeña laguna situada en una depresión que quedó al fundirse el hielo glaciar muerto al final de la última glaciación. Se encuentra a unos 1.052 metros de altitud y sus tonos azul verdosos cambian con la luz, la transparencia y la composición del agua. En el fondo brota agua subterránea. La tradición local añade una leyenda: un carro de heno tirado por dos bueyes habría desaparecido bajo la superficie y, semanas después, su yugo habría aparecido en el lago de Bled, al otro lado de las montañas. Desde el Meerauge, un sendero sencillo atraviesa un bosque de aire mágico y continúa hasta la amplia pradera de Märchenwiese, abierta ante el perfil de los Karawanken. Bodental reúne así una huella visible de la historia glaciar, relatos transmitidos en la región y un paisaje alpino tranquilo. Sus caminos permiten descubrirlo en distintas estaciones, entre el agua turquesa, el bosque y los prados de montaña.",
    "factLabel": "¿Sabía que…?",
    "fact": "El Meerauge se encuentra a unos 1.052 metros de altitud, en una depresión dejada por el hielo glaciar.",
    "imageAlt": "Agua turquesa de la laguna glaciar Meerauge en el valle de Bodental.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Bodental et Meerauge – joyau glaciaire de Carinthie | Europe Explorer",
    "description": "Découvrez la vallée du Bodental et le lac turquoise du Meerauge dans les Karawanken, façonnés par les glaciers et entourés de légendes.",
    "h1": "Bodental & Meerauge",
    "kicker": "Une vallée avec un œil de l’ère glaciaire",
    "lead": "Dans les Karawanken de Carinthie, la paisible vallée du Bodental abrite le Meerauge, un étang glaciaire aux reflets turquoise. Un sentier forestier mène jusqu’à la prairie de Märchenwiese.",
    "support": "Explorez le Meerauge, la vallée du Bodental et les paysages des Karawanken sur la carte Europe Explorer.",
    "cta": "Explorer le Bodental sur la carte",
    "storyTitle": "Une empreinte glaciaire enveloppée de légendes",
    "story": "Le Bodental est une haute vallée du sud de la Carinthie, encadrée par les versants boisés des Karawanken. Son site naturel le plus connu est le Meerauge, un petit étang installé dans une dépression laissée par la fonte d’un bloc de glace morte à la fin de la dernière période glaciaire. Situé à environ 1 052 mètres d’altitude, il présente des nuances bleu-vert qui varient selon la lumière, la limpidité et la composition de l’eau. Des sources souterraines alimentent le bassin par le fond. La tradition locale lui prête une histoire plus mystérieuse : un chariot de foin tiré par deux bœufs aurait disparu sous la surface, puis son joug aurait été retrouvé quelques semaines plus tard dans le lac de Bled, de l’autre côté des montagnes. Depuis le Meerauge, un chemin facile traverse une forêt féerique et rejoint la vaste prairie de Märchenwiese, ouverte devant le relief spectaculaire des Karawanken. Le Bodental associe ainsi une trace de l’histoire glaciaire, un folklore vivant et un paysage alpin paisible, propice aux promenades en toute saison. Le Bodental réunit ainsi mémoire glaciaire, récits locaux et promenades paisibles dans un paysage de montagne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Meerauge se trouve à environ 1 052 mètres d’altitude, dans une dépression laissée par la fonte de glace morte.",
    "imageAlt": "Eau turquoise de l’étang glaciaire du Meerauge dans la vallée du Bodental.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "title": "Bodental e Meerauge – gioiello glaciale della Carinzia | Europe Explorer",
    "description": "Scoprite la valle del Bodental e lo stagno turchese Meerauge nelle Caravanche, modellati dai ghiacciai e legati alle leggende locali.",
    "h1": "Bodental & Meerauge",
    "kicker": "Una valle con un occhio dell’era glaciale",
    "lead": "Tra le Caravanche della Carinzia si nasconde la tranquilla valle del Bodental. Il laghetto glaciale Meerauge brilla di turchese e un sentiero nel bosco conduce alla radura della Märchenwiese.",
    "support": "Esplora sulla mappa Europe Explorer il Meerauge, la valle del Bodental e il paesaggio delle Caravanche.",
    "cta": "Esplora il Bodental sulla mappa",
    "storyTitle": "Una conca glaciale avvolta dalle leggende",
    "story": "Il Bodental è un’alta valle della Carinzia meridionale, racchiusa dai pendii boscosi delle Caravanche. Il suo luogo naturale più noto è il Meerauge, un piccolo stagno in una conca formatasi quando si sciolse il ghiaccio morto lasciato dall’ultima glaciazione. Si trova a circa 1.052 metri di quota e le sue tonalità blu-verdi cambiano con la luce, la limpidezza e la composizione dell’acqua. Sul fondo affiorano sorgenti sotterranee. La tradizione locale aggiunge un racconto misterioso: un carro di fieno trainato da due buoi sarebbe sprofondato nello stagno e, alcune settimane dopo, il giogo sarebbe riapparso nel lago di Bled, oltre le montagne. Dal Meerauge un sentiero facile attraversa un bosco dall’atmosfera fiabesca e raggiunge l’ampia radura della Märchenwiese, aperta davanti al profilo imponente delle Caravanche. Il Bodental unisce così una traccia visibile della storia glaciale, leggende ancora vive e un paesaggio alpino tranquillo, da scoprire a piedi in diverse stagioni.",
    "factLabel": "Lo sapevate?",
    "fact": "Il Meerauge si trova a circa 1.052 metri di quota, in una conca lasciata dallo scioglimento del ghiaccio glaciale.",
    "imageAlt": "Acqua turchese dello stagno glaciale Meerauge nella valle del Bodental.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Bodental en het Meerauge – gletsjerjuweel in Karinthië | Europe Explorer",
    "description": "Ontdek het Bodental en de turquoise vijver Meerauge in de Karawanken, gevormd door gletsjers en verbonden met plaatselijke sagen.",
    "h1": "Bodental & Meerauge",
    "kicker": "Een dal met een oog uit de ijstijd",
    "lead": "Hoog in de Karawanken van Karinthië ligt het rustige Bodental. De gletsjervijver Meerauge glanst turquoise en een wandelpad voert door het bos naar de bergweide Märchenwiese.",
    "support": "Bekijk het Meerauge, het Bodental en het omliggende Karawankengebergte op de kaart van Europe Explorer.",
    "cta": "Ontdek Bodental op de kaart",
    "storyTitle": "Een gletsjerkom met een verhaal",
    "story": "Het Bodental is een hooggelegen dal in Zuid-Karinthië, omgeven door de beboste hellingen van de Karawanken. De bekendste natuurplek is het Meerauge, een kleine vijver in een kom die ontstond toen achtergebleven doodijs uit de laatste ijstijd smolt. Het water ligt op ongeveer 1.052 meter hoogte; de opvallende blauwgroene tinten veranderen met het licht, de helderheid en de samenstelling van het water. Op de bodem welt grondwater uit bronnen omhoog. Volgens een plaatselijke sage verdween ooit een hooiwagen met twee ossen in de diepte; weken later zou het juk in het meer van Bled aan de andere kant van de bergen zijn opgedoken. Vanaf het Meerauge loopt een gemakkelijke route door een sprookjesachtig bos naar de brede bergweide Märchenwiese, met de indrukwekkende Karawanken op de achtergrond. Zo brengt het Bodental een zichtbaar spoor van de ijstijd samen met levendige volksverhalen en een rustige alpiene omgeving. Wandelpaden maken het dal in verschillende seizoenen aantrekkelijk.",
    "factLabel": "Wist je dat?",
    "fact": "Het Meerauge ligt op ongeveer 1.052 meter hoogte in een kom die achterbleef na het smelten van doodijs.",
    "imageAlt": "Turquoise water van de gletsjervijver Meerauge in het Bodental.",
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bodental &amp; Meerauge</span></nav>'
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
      name: 'Bodental & Meerauge',
      alternateName: ['Bodental Valley and the Meerauge', 'Bodental a Meerauge', 'Bodental', 'Meerauge'],
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.471775, longitude: 14.217741 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: ['https://www.ferlach.at/system/web/zusatzseite.aspx?detailonr=225038134&menuonr=225038132&sprache=1', 'https://www.kaernten.at/motorrad/sehenswertes/naturerlebnisse/meerauge-bodental/', 'https://www.woerthersee.com/en/dc-new/detail/POI/meerauge-bodental']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bodental & Meerauge', item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="748" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
