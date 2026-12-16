import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/griffen'
const DESTINATION_ID = 'at-griffen'
const CENTER = { lat: '46.70396', lon: '14.73067', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Griffen_-_Ortsansicht.JPG/1280px-Griffen_-_Ortsansicht.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Griffen_-_Ortsansicht.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 739
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const REGION = {
  cs: 'Korutany', de: 'Kärnten', en: 'Carinthia',
  es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Griffen – hradní vrch, barevná jeskyně a příběh Korutan | Europe Explorer",
    "description": "Poznejte Griffen v Korutanech: hradní zříceniny na Schlossbergu, pravěké nálezy v barevné krápníkové jeskyni a odkaz Petera Handkeho.",
    "kicker": "Městečko pod vápencovou skálou s příběhem sahajícím do pravěku",
    "lead": "Nad Griffenem se zvedá Schlossberg, v jehož nitru se skrývá krápníková jeskyně a na vrcholu zřícenina někdejšího bamberkého hradu. Malé městečko tak spojuje pravěké stopy, středověké dějiny i literární odkaz Petera Handkeho.",
    "support": "Mapové zajímavosti z této oblasti pro vás připravujeme.",
    "cta": "Prozkoumat Griffen na mapě",
    "storyTitle": "Pod hradem se skrývá mnohem starší příběh",
    "factLabel": "Věděli jste?",
    "fact": "V květnu 2024 byla na Schlossbergu otevřena vyhlídková plošina Jauntalblick ze skla a oceli přímo nad strmou skalní stěnou.",
    "imageAlt": "Letecký pohled na městečko Griffen, vápencový Schlossberg a hradní zříceninu na jeho vrcholu.",
    "back": "Zpět na Korutany",
    "story": "Griffen je malé korutanské městečko, jehož podobu určuje nápadný vápencový Schlossberg. Už roku 822 se zdejší sídlo objevuje v listinách jako Crivina, tehdy majetek kláštera v Innichenu. Středověký Griffen vyrůstal ve stínu hradu, který bamberští biskupové vybudovali jako opěrný bod na cestě do údolí Lavanttal; poprvé je písemně doložen roku 1160. Ještě starší příběh ukrývá nitro kopce. V jeskyni se našly kosti jeskynních medvědů, obřích jelenů a srstnatých nosorožců i stopy dávného lidského osídlení. Jeskyně byla zpřístupněna roku 1956 a její barevné krápníky patří k nejvýraznějším přírodním zvláštnostem Korutan. Nad městem zůstávají hradní ruiny, zatímco v opatství Stift Griffen připomíná místní původ spisovatele Petera Handkeho."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Griffen – Burgberg, Tropfsteinhöhle und Kärntner Geschichte | Europe Explorer",
    "description": "Entdecken Sie Griffen in Kärnten: die Burgruine auf dem Schlossberg, die farbenreiche Tropfsteinhöhle und die Spuren der frühen Besiedlung.",
    "kicker": "Ein Marktort zwischen Kalkfelsen, Burg und Höhlenwelt",
    "lead": "Über Griffen erhebt sich der Schlossberg: Im Felsen liegt eine farbenreiche Tropfsteinhöhle, auf dem Gipfel stehen die Reste einer einst bedeutenden Burg. Der kleine Marktort verbindet urzeitliche Funde mit mittelalterlicher Geschichte und dem literarischen Erbe Peter Handkes.",
    "support": "Karteninhalte und Sehenswürdigkeiten aus dieser Gegend bereiten wir derzeit vor.",
    "cta": "Griffen auf der Karte entdecken",
    "storyTitle": "Unter der Burg beginnt eine viel ältere Geschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Im Mai 2024 wurde auf dem Schlossberg die Aussichtsplattform Jauntalblick aus Stahl und Glas eröffnet – direkt über der steilen Felswand.",
    "imageAlt": "Luftaufnahme von Griffen und dem Kalkfelsen Schlossberg mit der Burgruine.",
    "back": "Zurück nach Kärnten",
    "story": "Griffen ist ein kleiner Marktort in Kärnten, geprägt vom Kalkfelsen des Schlossbergs. Schon 822 erscheint der Ort als Crivina in einer Urkunde des Klosters Innichen. Das mittelalterliche Griffen wuchs im Schatten einer Burg, die die Bamberger Bischöfe als Stützpunkt an der Route ins Lavanttal errichten ließen; erstmals erwähnt wurde sie 1160. Eine ältere Geschichte birgt das Innere des Berges: In der Tropfsteinhöhle fand man Knochen von Höhlenbären, Riesenhirschen und Wollnashörnern sowie Spuren früher Menschen. Seit 1956 ist sie für Besucher geöffnet. Ihre farbenreichen Tropfsteine zählen zu den besonderen Naturzeugnissen Kärntens. Über dem Ort stehen die Burgruinen, während das Stift Griffen an den hier geborenen Schriftsteller Peter Handke erinnert."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Griffen – castle hill, colourful cave and Carinthian history | Europe Explorer",
    "description": "Discover Griffen in Carinthia: castle ruins on Schlossberg, a colourful show cave and traces of prehistoric settlement.",
    "kicker": "A small market town beneath a rock with a prehistoric past",
    "lead": "Schlossberg rises above Griffen, hiding a show cave in its limestone and the ruins of a former Bamberg castle on its summit. This small Carinthian town brings together prehistoric traces, medieval history and the literary legacy of Peter Handke.",
    "support": "We are preparing mapped points of interest for this area.",
    "cta": "Explore Griffen on the map",
    "storyTitle": "A much older story lies beneath the castle",
    "factLabel": "Did you know?",
    "fact": "In May 2024, the Jauntalblick viewing platform, made of steel and glass, opened directly above the Schlossberg’s steep rock face.",
    "imageAlt": "Aerial view of Griffen and the limestone Schlossberg with its castle ruins.",
    "back": "Back to Carinthia",
    "story": "Griffen is a small market town in Carinthia, defined by the limestone crag of Schlossberg. It appears as Crivina in a document of 822, then belonging to the monastery of Innichen. The medieval settlement grew beneath a castle built by the bishops of Bamberg to guard the route into the Lavant Valley; the fortress is first recorded in 1160. An older story lies inside the rock. The cave has yielded bones of cave bears, giant deer and woolly rhinoceroses, as well as traces of early human occupation. Open to visitors since 1956, its colourful formations are among Carinthia’s distinctive natural features. Castle ruins still crown the hill, while Stift Griffen recalls writer Peter Handke, who was born here. Rock, cave and literary memory give this Jaun Valley town a remarkable depth."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Griffen – castillo, cueva de estalactitas e historia de Carintia | Europe Explorer",
    "description": "Descubre Griffen, en Carintia: las ruinas del Schlossberg, su colorida cueva kárstica y las huellas de los primeros habitantes.",
    "kicker": "Un pueblo de mercado entre roca, castillo y mundo subterráneo",
    "lead": "El Schlossberg se alza sobre Griffen y guarda en su interior una cueva de estalactitas; en la cima permanecen las ruinas de un antiguo castillo de Bamberg. Este pequeño municipio reúne vestigios prehistóricos, historia medieval y el legado literario de Peter Handke.",
    "support": "Estamos preparando los puntos de interés del mapa para esta zona.",
    "cta": "Explorar Griffen en el mapa",
    "storyTitle": "Bajo el castillo se esconde una historia mucho más antigua",
    "factLabel": "¿Sabías que…?",
    "fact": "En mayo de 2024 se inauguró Jauntalblick, una plataforma de acero y vidrio situada sobre la pared rocosa del Schlossberg.",
    "imageAlt": "Vista aérea de Griffen y del peñón calizo Schlossberg con las ruinas del castillo.",
    "back": "Volver a Carintia",
    "story": "Griffen es una pequeña localidad de Carintia, marcada por el peñón calizo del Schlossberg. En 822 aparece como Crivina en un documento que la menciona como propiedad del monasterio de Innichen. La población medieval creció bajo un castillo construido por los obispos de Bamberg para proteger la ruta hacia el valle del Lavant; la fortaleza se cita por primera vez en 1160. Dentro de la roca se conserva una historia más antigua. La cueva ha proporcionado huesos de osos cavernarios, ciervos gigantes y rinocerontes lanudos, además de huellas de presencia humana. Abierta al público desde 1956, destaca por sus formaciones de vivos colores. Las ruinas dominan el pueblo y Stift Griffen recuerda al escritor Peter Handke, nacido aquí. Roca, cueva y memoria literaria definen este rincón de Carintia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Griffen – château, grotte colorée et histoire de Carinthie | Europe Explorer",
    "description": "Découvrez Griffen en Carinthie : ruines du Schlossberg, grotte aux concrétions colorées et traces d’occupation préhistorique.",
    "kicker": "Un bourg au pied d’un rocher chargé d’histoire",
    "lead": "Le Schlossberg domine Griffen : une grotte ornée de concrétions se cache dans son calcaire et les ruines d’un ancien château de Bamberg couronnent son sommet. Ce petit bourg de Carinthie réunit traces préhistoriques, histoire médiévale et héritage littéraire de Peter Handke.",
    "support": "Nous préparons actuellement les points d’intérêt cartographiques de cette région.",
    "cta": "Explorer Griffen sur la carte",
    "storyTitle": "Sous le château se cache une histoire bien plus ancienne",
    "factLabel": "Le saviez-vous ?",
    "fact": "En mai 2024, la plateforme panoramique Jauntalblick, en acier et en verre, a ouvert au-dessus de la paroi abrupte du Schlossberg.",
    "imageAlt": "Vue aérienne de Griffen et du rocher calcaire du Schlossberg avec les ruines du château.",
    "back": "Retour en Carinthie",
    "story": "Griffen est une commune de Carinthie, dominée par le rocher calcaire du Schlossberg. Le lieu apparaît dès 822 sous le nom de Crivina dans un document le rattachant à l’abbaye d’Innichen. Le bourg médiéval s’est développé à l’ombre d’un château construit par les évêques de Bamberg pour protéger la route vers la vallée de la Lavant ; la forteresse est attestée en 1160. Une histoire plus ancienne se cache dans le rocher. La grotte a livré des ossements d’ours des cavernes, de cerfs géants et de rhinocéros laineux, ainsi que des traces d’occupation humaine. Ouverte depuis 1956, elle est connue pour ses concrétions colorées. Les ruines dominent le village, et Stift Griffen rappelle Peter Handke, écrivain né ici. Rocher, grotte et mémoire littéraire donnent à Griffen une identité singulière."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Griffen – castello, grotta colorata e storia della Carinzia | Europe Explorer",
    "description": "Scopri Griffen in Carinzia: le rovine sullo Schlossberg, la grotta dalle concrezioni colorate e le tracce della presenza preistorica.",
    "kicker": "Un borgo ai piedi di una rupe dalla storia antichissima",
    "lead": "Lo Schlossberg domina Griffen: nella roccia calcarea si apre una grotta visitabile, mentre sulla cima restano le rovine di un antico castello dei vescovi di Bamberga. Il piccolo borgo carinziano unisce tracce preistoriche, storia medievale e il legame con lo scrittore Peter Handke.",
    "support": "Stiamo preparando i punti di interesse cartografici per questa zona.",
    "cta": "Esplora Griffen sulla mappa",
    "storyTitle": "Sotto il castello si nasconde una storia molto più antica",
    "factLabel": "Lo sapevi?",
    "fact": "Nel maggio 2024 è stata inaugurata Jauntalblick, una piattaforma panoramica in acciaio e vetro sopra la parete rocciosa dello Schlossberg.",
    "imageAlt": "Veduta aerea di Griffen e della rupe calcarea dello Schlossberg con le rovine del castello.",
    "back": "Torna in Carinzia",
    "story": "Griffen è un piccolo borgo di mercato della Carinzia, dominato dalla rupe calcarea dello Schlossberg. Il luogo compare nel 822 come Crivina in un documento che lo indica come proprietà del monastero di Innichen. Il centro medievale crebbe all’ombra di un castello costruito dai vescovi di Bamberga per presidiare la via verso la valle della Lavant; la fortezza è attestata nel 1160. Nella roccia si conserva una storia più antica. La grotta ha restituito ossa di orsi delle caverne, cervi giganti e rinoceronti lanosi, oltre a tracce di presenza umana. Aperta ai visitatori dal 1956, è nota per le concrezioni dai colori vivaci. Le rovine dominano il paese e l’abbazia di Stift Griffen ricorda lo scrittore Peter Handke, nato qui. Rupe, grotta e memoria letteraria rendono Griffen speciale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Griffen – kasteelruïne, kleurrijke druipsteengrot en geschiedenis | Europe Explorer",
    "description": "Ontdek Griffen in Karinthië: de kasteelruïne op de Schlossberg, de kleurrijke druipsteengrot en sporen van prehistorische bewoning.",
    "kicker": "Een marktstadje onder een rots met een prehistorisch verleden",
    "lead": "Boven Griffen rijst de Schlossberg op. In de kalksteen ligt een druipsteengrot verscholen en op de top staan de resten van een voormalig kasteel van Bamberg. Het kleine stadje verbindt prehistorische sporen, middeleeuwse geschiedenis en het literaire erfgoed van Peter Handke.",
    "support": "We bereiden de kaartpunten voor deze omgeving momenteel voor.",
    "cta": "Ontdek Griffen op de kaart",
    "storyTitle": "Onder het kasteel schuilt een veel ouder verhaal",
    "factLabel": "Wist je dat?",
    "fact": "In mei 2024 werd Jauntalblick geopend: een uitkijkplatform van staal en glas, direct boven de steile rotswand van de Schlossberg.",
    "imageAlt": "Luchtfoto van Griffen en de kalkrots Schlossberg met de kasteelruïne.",
    "back": "Terug naar Karinthië",
    "story": "Griffen is een klein marktstadje in Karinthië, getekend door de kalkrots van de Schlossberg. Al in 822 wordt de plaats als Crivina vermeld in een oorkonde van het klooster van Innichen. Het middeleeuwse Griffen groeide in de schaduw van een burcht die de bisschoppen van Bamberg lieten bouwen om de route naar het Lavanttal te bewaken; de burcht wordt voor het eerst genoemd in 1160. In de rots schuilt een ouder verhaal. In de druipsteengrot zijn botten gevonden van holenberen, reuzenherten en wolharige neushoorns, naast sporen van vroege menselijke bewoning. Sinds 1956 is de grot toegankelijk; de kleurrijke formaties behoren tot de bijzondere natuurverschijnselen van Karinthië. De ruïne torent boven het stadje uit en Stift Griffen herinnert aan schrijver Peter Handke, die hier werd geboren."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Griffen</span></nav>'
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
      '@type': 'City',
      name: 'Griffen',
      alternateName: ['Crivina', 'Marktgemeinde Griffen'],
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.70444, longitude: 14.73278 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.griffen.gv.at/Peter_Handke/Griffen/Griffen_Geschichte',
        'https://www.griffen.gv.at/Schlossberg_Griffen_1',
        'https://www.kaernten.at/reiseziele/orte/griffen/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Griffen', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml(lang)}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Griffen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
