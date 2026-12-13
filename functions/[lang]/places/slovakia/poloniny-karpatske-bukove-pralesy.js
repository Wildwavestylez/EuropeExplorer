import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-poloniny-karpatske-bukove-pralesy'
const SLUG='/places/slovakia/poloniny-karpatske-bukove-pralesy'
// Standalone global natural destination: Poloniny and the Carpathian beech forests are a landscape, not a town hub.
const CENTER={lat:'49.084488',lon:'22.557012',zoom:'11'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Poloniny_-_Beech_forest_virgin_area_01.JPG/1280px-Poloniny_-_Beech_forest_virgin_area_01.JPG',filePage:'https://commons.wikimedia.org/wiki/File:Poloniny_-_Beech_forest_virgin_area_01.JPG',author:'Lichinga',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Poloniny a Karpatské bukové pralesy",
    "title": "Poloniny a Karpatské bukové pralesy – příroda UNESCO | Europe Explorer",
    "description": "Objevte Poloniny na severovýchodě Slovenska: původní bukové pralesy UNESCO, horské louky Bukovských vrchů a krajinu na trojmezí.",
    "kicker": "Na východě Karpat, kde les žije vlastním tempem",
    "lead": "V nejvýchodnějším cípu Slovenska se zvedají Bukovské vrchy, jejichž hluboké lesy ukrývají jedny z nejcennějších karpatských bukových pralesů.",
    "support": "Prohlédněte si Poloniny, lesní rezervace a horskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Poloniny na mapě",
    "storyTitle": "Pralesy, které uchovaly přirozený rytmus Karpat",
    "factLabel": "Věděli jste?",
    "fact": "Kremenec je místem, kde se setkávají hranice Slovenska, Polska a Ukrajiny.",
    "imageAlt": "Původní bukový les Stužica v Národním parku Poloniny na východě Slovenska",
    "back": "Zpět na Slovensko",
    "story": "Poloniny leží na severovýchodě Slovenska v Bukovských vrších, při hranicích s Polskem a Ukrajinou. Národní park tvoří rozsáhlé lesy, horské louky zvané poloniny a hluboká údolí. Jeho nejcennější částí jsou bukové a jedlobukové pralesy, v nichž se přirozeně vyvíjejí staré stromy, vývraty i tlející dřevo. Několik lokalit je součástí přeshraničního světového dědictví UNESCO věnovaného původním bukovým lesům Evropy. Havešová, Rožok a Stužica byly zapsány v roce 2007, Udava se připojila později. Stužica patří k nejpůsobivějším ukázkám přirozeného vývoje karpatského lesa. Z obce Nová Sedlica vedou trasy do hor i k vrcholu Kremenec, kde se setkávají hranice tří států. Poloniny spojují vzácné lesní ekosystémy, tiché horské scenérie a jedinečnou pohraniční polohu."
  },
  "de": {
    "locale": "de_SK",
    "name": "Poloniny und die Karpaten-Buchenurwälder",
    "title": "Poloniny und Karpaten-Buchenurwälder – UNESCO-Naturerbe | Europe Explorer",
    "description": "Entdecken Sie Poloniny im Nordosten der Slowakei: ursprüngliche Buchenwälder des UNESCO-Welterbes und die Berglandschaft der Bukovské vrchy.",
    "kicker": "Wo die Karpatenwälder ihren eigenen Rhythmus bewahren",
    "lead": "Im äußersten Osten der Slowakei erheben sich die Bukovské vrchy. Ihre ausgedehnten Wälder bewahren einige der wertvollsten Buchenurwälder der Karpaten.",
    "support": "Entdecken Sie Poloniny, die Waldreservate und die Berglandschaft auf der Europe-Explorer-Karte.",
    "cta": "Poloniny auf der Karte entdecken",
    "storyTitle": "Wälder, die den natürlichen Rhythmus der Karpaten bewahren",
    "factLabel": "Schon gewusst?",
    "fact": "Am Kremenec treffen die Grenzen der Slowakei, Polens und der Ukraine aufeinander.",
    "imageAlt": "Ursprünglicher Buchenwald Stužica im Nationalpark Poloniny im Osten der Slowakei",
    "back": "Zurück zur Slowakei",
    "story": "Die Poloniny liegen im Nordosten der Slowakei, in den Bukovské vrchy nahe Polen und der Ukraine. Besonders wertvoll sind die Buchen- und Buchen-Tannen-Urwälder, in denen alte Bäume, umgestürzte Stämme und Totholz natürliche Kreisläufe bilden. Mehrere Gebiete gehören zum UNESCO-Welterbe der alten und ursprünglichen Buchenwälder Europas. Havešová, Rožok und Stužica wurden 2007 aufgenommen, Udava kam später hinzu. Stužica zeigt eindrucksvoll die natürliche Entwicklung eines Karpatenwaldes. Das abgelegene Dorf Nová Sedlica ist ein Ausgangspunkt für Wanderungen zum Kremenec, wo die Grenzen der Slowakei, Polens und der Ukraine zusammentreffen. Die Poloniny verbinden seltene Wälder und stille Berglandschaften an einer außergewöhnlichen Grenze."
  },
  "en": {
    "locale": "en_SK",
    "name": "Poloniny and the Carpathian Beech Forests",
    "title": "Poloniny and the Carpathian Beech Forests – UNESCO nature | Europe Explorer",
    "description": "Explore Poloniny in north-eastern Slovakia, with UNESCO-listed primeval beech forests, mountain meadows and the remote Bukovské vrchy.",
    "kicker": "Where the Carpathian forest keeps its own rhythm",
    "lead": "In Slovakia’s far north-east, the Bukovské vrchy shelter some of the Carpathians’ most remarkable primeval beech forests.",
    "support": "Explore Poloniny, its forest reserves and mountain landscapes on the Europe Explorer map.",
    "cta": "Explore Poloniny on the map",
    "storyTitle": "Forests that preserve the Carpathians’ natural rhythm",
    "factLabel": "Did you know?",
    "fact": "Kremenec is the meeting point of the borders of Slovakia, Poland and Ukraine.",
    "imageAlt": "Primeval beech forest in Stužica, within Poloniny National Park in eastern Slovakia",
    "back": "Back to Slovakia",
    "story": "Poloniny lies in north-eastern Slovakia, in the Bukovské vrchy near Poland and Ukraine. Its most valuable areas are beech and beech-fir primeval forests, where old trees, fallen trunks and decaying wood remain part of natural forest cycles. Several sites belong to the UNESCO World Heritage property of Europe’s Ancient and Primeval Beech Forests. Havešová, Rožok and Stužica were inscribed in 2007, with Udava added later. Stužica is a striking example of the natural development of Carpathian woodland. The remote village of Nová Sedlica is a starting point for trails towards Kremenec, where the borders of Slovakia, Poland and Ukraine meet. Poloniny brings together rare forest ecosystems, quiet mountain scenery along a distinctive frontier."
  },
  "es": {
    "locale": "es_SK",
    "name": "Poloniny y los hayedos primarios de los Cárpatos",
    "title": "Poloniny y los hayedos primarios de los Cárpatos | Europe Explorer",
    "description": "Descubre Poloniny, en el noreste de Eslovaquia: hayedos primarios de la UNESCO, praderas de montaña y paisajes de los Cárpatos.",
    "kicker": "Bosques carpáticos que conservan su ritmo natural",
    "lead": "En el extremo nororiental de Eslovaquia, los montes Bukovské vrchy protegen algunos de los hayedos primarios más valiosos de los Cárpatos.",
    "support": "Explora Poloniny, sus reservas forestales y sus paisajes de montaña en el mapa de Europe Explorer.",
    "cta": "Explorar Poloniny en el mapa",
    "storyTitle": "Bosques que conservan el ritmo natural de los Cárpatos",
    "factLabel": "¿Sabías que…?",
    "fact": "Kremenec es el punto donde se encuentran las fronteras de Eslovaquia, Polonia y Ucrania.",
    "imageAlt": "Hayedo primario de Stužica en el Parque Nacional Poloniny, al este de Eslovaquia",
    "back": "Volver a Eslovaquia",
    "story": "Poloniny se encuentra en el noreste de Eslovaquia, en los montes Bukovské vrchy, cerca de Polonia y Ucrania. Su mayor tesoro son los hayedos y hayedo-abetales primarios, donde árboles antiguos, troncos caídos y madera muerta siguen los ciclos naturales del bosque. Varias zonas forman parte del bien de la UNESCO dedicado a los hayedos antiguos y primarios de Europa. Havešová, Rožok y Stužica se inscribieron en 2007; Udava se incorporó más tarde. Stužica muestra la evolución natural de los bosques carpáticos. Nová Sedlica permite iniciar rutas hacia Kremenec, donde confluyen las fronteras de Eslovaquia, Polonia y Ucrania. Poloniny reúne bosques excepcionales, paisajes tranquilos y una singular geografía fronteriza."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Poloniny et les hêtraies primaires des Carpates",
    "title": "Poloniny et les hêtraies primaires des Carpates | Europe Explorer",
    "description": "Découvrez Poloniny, au nord-est de la Slovaquie : hêtraies primaires inscrites à l’UNESCO et paysages des Carpates.",
    "kicker": "Des forêts carpatiques au rythme de la nature",
    "lead": "À l’extrême nord-est de la Slovaquie, les monts Bukovské vrchy abritent certaines des hêtraies primaires les plus précieuses des Carpates.",
    "support": "Explorez Poloniny, ses réserves forestières et ses paysages de montagne sur la carte Europe Explorer.",
    "cta": "Explorer Poloniny sur la carte",
    "storyTitle": "Des forêts qui préservent le rythme naturel des Carpates",
    "factLabel": "Le saviez-vous ?",
    "fact": "Kremenec est le point de rencontre des frontières slovaque, polonaise et ukrainienne.",
    "imageAlt": "Hêtraie primaire de Stužica dans le parc national de Poloniny, à l’est de la Slovaquie",
    "back": "Retour en Slovaquie",
    "story": "Poloniny se trouve au nord-est de la Slovaquie, dans les monts Bukovské vrchy, près de la Pologne et de l’Ukraine. Ses milieux les plus précieux sont les hêtraies et hêtraies-sapinières anciennes, où arbres âgés, troncs tombés et bois mort suivent les cycles naturels. Plusieurs secteurs appartiennent au bien de l’UNESCO consacré aux forêts anciennes et primaires de hêtres d’Europe. Havešová, Rožok et Stužica ont été inscrits en 2007 ; Udava les a rejoints plus tard. Stužica illustre la dynamique naturelle des forêts des Carpates. Depuis le village de Nová Sedlica, des sentiers mènent à Kremenec, où se rencontrent les frontières slovaque, polonaise et ukrainienne. Poloniny associe forêts rares, reliefs paisibles et paysage frontalier singulier."
  },
  "it": {
    "locale": "it_SK",
    "name": "Poloniny e le faggete primarie dei Carpazi",
    "title": "Poloniny e le faggete primarie dei Carpazi | Europe Explorer",
    "description": "Scopri Poloniny, nel nord-est della Slovacchia: faggete primarie UNESCO, pascoli montani e paesaggi dei Carpazi.",
    "kicker": "Le foreste dei Carpazi al ritmo della natura",
    "lead": "Nell’estremo nord-est della Slovacchia, i monti Bukovské vrchy custodiscono alcune delle faggete primarie più preziose dei Carpazi.",
    "support": "Esplora Poloniny, le riserve forestali e i paesaggi montani sulla mappa di Europe Explorer.",
    "cta": "Esplora Poloniny sulla mappa",
    "storyTitle": "Foreste che conservano il ritmo naturale dei Carpazi",
    "factLabel": "Lo sapevi?",
    "fact": "Kremenec è il punto d’incontro dei confini di Slovacchia, Polonia e Ucraina.",
    "imageAlt": "Foresta primaria di faggi a Stužica, nel Parco Nazionale Poloniny, nella Slovacchia orientale",
    "back": "Torna in Slovacchia",
    "story": "Poloniny si trova nel nord-est della Slovacchia, nei monti Bukovské vrchy, vicino a Polonia e Ucraina. Gli ambienti più preziosi sono le faggete e le faggete miste ad abete di carattere primario, dove alberi vetusti, tronchi caduti e legno morto seguono i ritmi naturali del bosco. Diverse aree fanno parte del sito UNESCO dedicato alle faggete antiche e primordiali d’Europa. Havešová, Rožok e Stužica furono iscritte nel 2007; Udava si è aggiunta in seguito. Stužica mostra la dinamica naturale delle foreste carpatiche. Da Nová Sedlica partono sentieri verso Kremenec, dove si incontrano i confini di Slovacchia, Polonia e Ucraina. Poloniny unisce boschi rari, montagne silenziose e un paesaggio di frontiera."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Poloniny en de oeroude Karpatische beukenbossen",
    "title": "Poloniny en de oeroude Karpatische beukenbossen | Europe Explorer",
    "description": "Ontdek Poloniny in noordoostelijk Slowakije: UNESCO-beukenbossen, bergweiden en het afgelegen landschap van de Karpaten.",
    "kicker": "Karpatische bossen die hun natuurlijke ritme bewaren",
    "lead": "In het uiterste noordoosten van Slowakije beschermen de Bukovské-bergen enkele van de meest waardevolle oeroude beukenbossen van de Karpaten.",
    "support": "Ontdek Poloniny, de bosreservaten en het berglandschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Poloniny op de kaart",
    "storyTitle": "Bossen die het natuurlijke ritme van de Karpaten bewaren",
    "factLabel": "Wist je dat?",
    "fact": "Op de Kremenec komen de grenzen van Slowakije, Polen en Oekraïne samen.",
    "imageAlt": "Oeroud beukenbos in Stužica, in Nationaal Park Poloniny in het oosten van Slowakije",
    "back": "Terug naar Slowakije",
    "story": "Poloniny ligt in het noordoosten van Slowakije, in het Bukovské-gebergte bij Polen en Oekraïne. Het meest waardevol zijn de oude beuken- en beuken-sparrenbossen, waar oude bomen, omgevallen stammen en dood hout deel blijven van natuurlijke boscycli. Verschillende gebieden behoren tot het UNESCO-werelderfgoed van oude en oeroude beukenbossen in Europa. Havešová, Rožok en Stužica werden in 2007 ingeschreven; Udava volgde later. Stužica toont de natuurlijke ontwikkeling van Karpatische bossen. Vanuit het afgelegen dorp Nová Sedlica lopen wandelroutes naar Kremenec, waar de grenzen van Slowakije, Polen en Oekraïne samenkomen. Poloniny verenigt zeldzame bosecosystemen, stille berglandschappen en een bijzondere grensligging."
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'Park', name: t.name, alternateName: ['Poloniny National Park', 'Bukovské vrchy', 'Carpathian Beech Forests', 'Havešová', 'Rožok', 'Stužica', 'Udava'], containedInPlace: { '@type': 'Place', name: 'Bukovské vrchy, north-eastern Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.084488, longitude: 22.557012 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route }, { '@type': 'ListItem', position: 3, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
