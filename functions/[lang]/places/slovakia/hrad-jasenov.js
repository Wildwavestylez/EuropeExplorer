import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-hrad-jasenov'
const SLUG='/places/slovakia/hrad-jasenov'
// Standalone global landmark: Jasenov is a small municipality, not a parent-city hub.
const CENTER={lat:'48.891081',lon:'21.910617',zoom:'16'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Jasenov_Castle_10.jpg/1280px-Jasenov_Castle_10.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Jasenov_Castle_10.jpg',author:'P.matel',license:'Public domain',licenseUrl:'https://commons.wikimedia.org/wiki/Template:PD-self'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Jasenov",
    "title": "Hrad Jasenov – zřícenina s příběhem falešných mincí | Europe Explorer",
    "description": "Objevte Hrad Jasenov v Humenských vrších. Poznejte středověké sídlo Drugetů, mincovní dílnu i zkázu roku 1644.",
    "kicker": "Středověká pevnost nad údolím Laborce",
    "lead": "Na zalesněném svahu nad obcí Jasenov se zachovaly zdi hradu, v němž se kdysi razily falešné mince. Jeho příběh spojuje šlechtickou moc, hospodářské zázemí i dramatický zánik roku 1644.",
    "support": "Prohlédněte si hradní návrší v Humenských vrších a okolí Jasenova na mapě Europe Exploreru.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Hrad, který ukrýval mincovní dílnu",
    "factLabel": "Věděli jste?",
    "fact": "Inventář z roku 1621 uvádí na hradě mimo jiné kapli, vězení, pekárnu a nástroje pro odlévání mincí.",
    "imageAlt": "Mohutná kamenná věž a obvodové zdi zříceniny hradu Jasenov",
    "back": "Zpět na Slovensko",
    "story": "Hrad Jasenov vyrůstal na zalesněném svahu Humenských vrchů na přelomu 13. a 14. století. Nejstarší zprávy z let 1322 až 1327 už uvádějí jeho kastelána a správu v rukou rodu Drugetů. Pevnost nebyla jen vojenským bodem: na počátku 17. století se stala hospodářským centrem humenského panství. Inventář z roku 1621 popisuje paláce, kapli, vězení, pekárnu i rozsáhlé sklepy. Nejneobvyklejší stopu zanechala dílna na falešné mince, doložená nástroji pro jejich odlévání. Roku 1644 hrad dobyla vojska Juraje I. Rákócziho a areál zůstal zpustošený. Obnovu zahájil až hrabě Andrássy roku 1903; další práce přerušily světové války. Dnes zříceninu zachraňuje obec společně s dobrovolníky, kteří zajišťují její postupnou konzervaci a zpřístupnění návštěvníkům."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Jasenov",
    "title": "Burg Jasenov – Ruine mit einer Münzfälscherwerkstatt | Europe Explorer",
    "description": "Entdecken Sie Burg Jasenov in den Humenné-Bergen: die mittelalterliche Festung der Drugeth, ihre Münzfälscherwerkstatt und das Jahr 1644.",
    "kicker": "Eine mittelalterliche Festung über dem Tal",
    "lead": "Auf einem bewaldeten Hang über dem Dorf Jasenov stehen die Mauern einer Burg, in der einst falsche Münzen hergestellt wurden. Ihre Geschichte erzählt von Adelsherrschaft, wirtschaftlicher Bedeutung und der Zerstörung von 1644.",
    "support": "Entdecken Sie die Burgruine in den Humenné-Bergen und die Umgebung von Jasenov auf der Europe-Explorer-Karte.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Die Burg mit der geheimnisvollen Münzwerkstatt",
    "factLabel": "Schon gewusst?",
    "fact": "Das Inventar von 1621 nennt eine Kapelle, ein Gefängnis, eine Bäckerei und Werkzeuge zum Münzengießen.",
    "imageAlt": "Mächtiger Steinturm und Ringmauern der Burgruine Jasenov",
    "back": "Zurück in die Slowakei",
    "story": "Burg Jasenov entstand um die Wende vom 13. zum 14. Jahrhundert an einem bewaldeten Hang der Humenné-Berge. Schriftliche Nachrichten aus den Jahren 1322 bis 1327 nennen bereits einen Kastellan und die Familie Drugeth. Die Anlage war nicht nur ein Wehrbau: Anfang des 17. Jahrhunderts wurde sie zum Wirtschaftszentrum der Herrschaft Humenné. Ein Inventar von 1621 verzeichnet Paläste, Kapelle, Gefängnis, Bäckerei und große Keller. Besonders ungewöhnlich ist die Münzfälscherwerkstatt, belegt durch Gussformen und Werkzeuge. 1644 eroberten Truppen von Georg I. Rákóczi die Burg und verwüsteten sie. Graf Andrássy begann 1903 mit der Wiederherstellung; die Weltkriege unterbrachen weitere Arbeiten. Heute sichern die Gemeinde und freiwillige Helfer die Ruine."
  },
  "en": {
    "locale": "en_GB",
    "name": "Jasenov Castle",
    "title": "Jasenov Castle – medieval ruins and a coin-forging story | Europe Explorer",
    "description": "Explore Jasenov Castle in the Humenné Hills, its medieval Drugeth history, a documented counterfeit coin workshop and its destruction in 1644.",
    "kicker": "A medieval stronghold above the Laborec valley",
    "lead": "On a wooded slope above Jasenov, the remains of a castle preserve the story of a medieval stronghold where counterfeit coins were made. Its past links noble power, an estate centre and the dramatic destruction of 1644.",
    "support": "Explore the castle hill in the Humenné Hills and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A castle with a counterfeit coin workshop",
    "factLabel": "Did you know?",
    "fact": "An inventory from 1621 lists a chapel, prison, bakery and tools used for casting coins at the castle.",
    "imageAlt": "Massive stone tower and curtain walls of Jasenov Castle ruins",
    "back": "Back to Slovakia",
    "story": "Jasenov Castle rose on a wooded slope of the Humenné Hills around the turn of the thirteenth and fourteenth centuries. Records from 1322 to 1327 already mention its castellan and its connection with the Drugeth family. The fortress served more than a military purpose: by the early seventeenth century it was an economic centre of the Humenné estate. An inventory from 1621 lists palaces, a chapel, a prison, a bakery and extensive cellars. Its most unusual chapter is a counterfeiting workshop, documented by moulds and coin-casting tools. In 1644, troops led by George I Rákóczi captured and devastated the castle. Count Andrássy began restoration in 1903, but the world wars halted further efforts. Today, the municipality and local volunteers protect the evocative ruins."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Jasenov",
    "title": "Castillo de Jasenov – ruinas medievales e historia de moneda falsa | Europe Explorer",
    "description": "Descubre el castillo de Jasenov, en los montes de Humenné: la historia de los Drugeth, su taller de moneda falsa y la destrucción de 1644.",
    "kicker": "Una fortaleza medieval sobre el valle",
    "lead": "En una ladera boscosa sobre Jasenov se conservan los restos de un castillo donde antaño se fabricaban monedas falsas. Su historia reúne el poder nobiliario, la vida económica de una señoría y la destrucción de 1644.",
    "support": "Explora la colina del castillo en los montes de Humenné y el paisaje de Jasenov en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "El castillo del taller de moneda falsa",
    "factLabel": "¿Sabías que…?",
    "fact": "El inventario de 1621 menciona una capilla, una prisión, una panadería y herramientas para fundir monedas.",
    "imageAlt": "Gran torre de piedra y murallas de las ruinas del castillo de Jasenov",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Jasenov se levantó en una ladera boscosa de los montes de Humenné entre finales del siglo XIII y comienzos del XIV. Los documentos de 1322 a 1327 ya mencionan a su castellano y su vínculo con la familia Drugeth. La fortaleza tuvo también una función económica: a principios del siglo XVII se convirtió en centro de la señoría de Humenné. Un inventario de 1621 registra palacios, capilla, prisión, panadería y amplias bodegas. Su episodio más singular fue un taller de falsificación de moneda, conocido por sus moldes y herramientas de fundición. En 1644, las tropas de Jorge I Rákóczi tomaron y devastaron el castillo. El conde Andrássy inició su restauración en 1903, pero las guerras mundiales interrumpieron los trabajos. Hoy el municipio y voluntarios locales protegen las ruinas."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Jasenov",
    "title": "Château de Jasenov – ruines médiévales et fausse monnaie | Europe Explorer",
    "description": "Découvrez le château de Jasenov dans les monts de Humenné : les Drugeth, l’atelier de fausse monnaie et la destruction de 1644.",
    "kicker": "Une forteresse médiévale au-dessus de la vallée",
    "lead": "Sur un versant boisé au-dessus de Jasenov subsistent les murs d’un château où l’on fabriquait autrefois de fausses pièces. Son histoire mêle pouvoir seigneurial, vie économique du domaine et destruction dramatique en 1644.",
    "support": "Explorez la colline du château dans les monts de Humenné et les environs de Jasenov sur la carte Europe Explorer.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Le château et son atelier de fausse monnaie",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’inventaire de 1621 mentionne une chapelle, une prison, une boulangerie et des outils pour couler des pièces.",
    "imageAlt": "Puissante tour de pierre et enceinte des ruines du château de Jasenov",
    "back": "Retour en Slovaquie",
    "story": "Le château de Jasenov fut édifié sur un versant boisé des monts de Humenné, à la charnière des XIIIe et XIVe siècles. Des documents de 1322 à 1327 mentionnent déjà son châtelain et son lien avec la famille Drugeth. La forteresse avait aussi une fonction économique : au début du XVIIe siècle, elle devint un centre du domaine de Humenné. Un inventaire de 1621 décrit palais, chapelle, prison, boulangerie et vastes caves. Son épisode le plus singulier reste un atelier de fausse monnaie, attesté par des moules et outils de frappe. En 1644, les troupes de Georges Ier Rákóczi prirent et dévastèrent le château. Le comte Andrássy lança une restauration en 1903, interrompue par les guerres mondiales. Aujourd’hui, la commune et des bénévoles veillent sur ces ruines."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Jasenov",
    "title": "Castello di Jasenov – rovine medievali e monete false | Europe Explorer",
    "description": "Scopri il castello di Jasenov nei monti di Humenné: i Drugeth, il laboratorio di monete false e la distruzione del 1644.",
    "kicker": "Una fortezza medievale sopra la valle",
    "lead": "Su un pendio boscoso sopra Jasenov restano le mura di un castello dove un tempo si producevano monete false. La sua storia intreccia potere nobiliare, vita economica della signoria e la drammatica distruzione del 1644.",
    "support": "Esplora la collina del castello nei monti di Humenné e il paesaggio intorno a Jasenov sulla mappa Europe Explorer.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Il castello del laboratorio di monete false",
    "factLabel": "Lo sapevi?",
    "fact": "L’inventario del 1621 cita una cappella, una prigione, un forno e strumenti per fondere monete.",
    "imageAlt": "Imponente torre di pietra e mura perimetrali delle rovine del castello di Jasenov",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Jasenov sorse su un pendio boscoso dei monti di Humenné tra la fine del XIII e l’inizio del XIV secolo. Documenti del 1322–1327 citano già il suo castellano e il legame con la famiglia Drugeth. La fortezza ebbe anche un ruolo economico: all’inizio del Seicento divenne un centro della signoria di Humenné. Un inventario del 1621 elenca palazzi, cappella, prigione, forno e ampie cantine. La vicenda più insolita riguarda un laboratorio di falsificazione di monete, attestato da stampi e strumenti per la fusione. Nel 1644 le truppe di Giorgio I Rákóczi conquistarono e devastarono il castello. Il conte Andrássy avviò i restauri nel 1903, ma le guerre mondiali interruppero i lavori. Oggi il comune e i volontari locali si impegnano a salvare le suggestive rovine."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Jasenov",
    "title": "Kasteel Jasenov – middeleeuwse ruïne en verhaal van valse munten | Europe Explorer",
    "description": "Ontdek kasteel Jasenov in het Humenné-gebergte: de Drugeth-geschiedenis, een werkplaats voor valse munten en de verwoesting in 1644.",
    "kicker": "Een middeleeuwse vesting boven het dal",
    "lead": "Op een beboste helling boven Jasenov staan de resten van een kasteel waar ooit valse munten werden gemaakt. Het verhaal verbindt adellijke macht, het economische leven van een landgoed en de dramatische verwoesting in 1644.",
    "support": "Verken de kasteelheuvel in het Humenné-gebergte en het landschap rond Jasenov op de Europe Explorer-kaart.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Het kasteel met de werkplaats voor valse munten",
    "factLabel": "Wist je dat?",
    "fact": "Een inventaris uit 1621 vermeldt een kapel, gevangenis, bakkerij en gereedschap om munten te gieten.",
    "imageAlt": "Grote stenen toren en ringmuren van de ruïne van kasteel Jasenov",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Jasenov verrees rond de overgang van de dertiende naar de veertiende eeuw op een beboste helling van het Humenné-gebergte. Oorkonden uit 1322 tot 1327 vermelden al een kasteelvoogd en de band met de familie Drugeth. Het fort had meer dan een militaire functie: begin zeventiende eeuw werd het een economisch centrum van het landgoed Humenné. Een inventaris uit 1621 noemt paleizen, kapel, gevangenis, bakkerij en grote kelders. Het opmerkelijkste hoofdstuk is een werkplaats voor valse munten, aangetoond door gietvormen en gereedschap. In 1644 veroverden en verwoestten troepen van George I Rákóczi het kasteel. Graaf Andrássy begon in 1903 met herstel, maar de wereldoorlogen legden het werk stil. Vandaag beschermen de gemeente en lokale vrijwilligers de ruïne en haar bijzondere karakter."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Jasenovský hrad', 'Jasenov Castle', 'Jasenov', 'Jeszenő vára'], containedInPlace: { '@type': 'Place', name: 'Jasenov, Humenné District, Prešov Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.891081, longitude: 21.910617 }, description: t.description, url: canonical, image: PHOTO.src },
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
