import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-dreveny-chram-topola'
const SLUG='/places/slovakia/dreveny-chram-topola'
// Standalone global landmark: Bodružal is a small village, not a parent-city hub.
const CENTER={lat:'49.0442',lon:'22.3567',zoom:'17'}
const PHOTO={src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Dreven%C3%BD_chr%C3%A1m_v_Topoli.jpg/1920px-Dreven%C3%BD_chr%C3%A1m_v_Topoli.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Dreven%C3%BD_chr%C3%A1m_v_Topoli.jpg',author:'Plepo',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Dřevěný chrám v Topoli",
    "title": "Dřevěný chrám v Topoli – karpatská roubená památka | Europe Explorer",
    "description": "Objevte dřevěný řeckokatolický chrám v Topoli z doby kolem roku 1700, jeho ikonostas a příběh rusínského buditele Alexandra Duchnoviče.",
    "kicker": "Karpatská sakrální architektura kolem roku 1700",
    "lead": "Na návrší nad obcí Topoľa stojí výjimečný dřevěný řeckokatolický chrám. Roubená stavba bojkovského typu, šindelová střecha a ikonostas z 18. století vyprávějí příběh karpatské víry i rusínské kultury.",
    "support": "Najděte chrám na mapě Europe Exploreru a objevujte další památky v krajině Polonin.",
    "cta": "Prozkoumat chrám na mapě",
    "storyTitle": "Dřevěná cerkev nad Topolí",
    "factLabel": "Věděli jste?",
    "fact": "V předsíni chrámu je od roku 2012 expozice věnovaná Alexandru Duchnovičovi a dějinám řeckokatolické církve.",
    "imageAlt": "Dřevěný řeckokatolický chrám v Topoli s mohutnou šindelovou střechou a okolním hřbitovem",
    "back": "Zpět na Slovensko",
    "story": "Na strmém návrší nad obcí Topoľa v severovýchodním Slovensku stojí dřevěný řeckokatolický chrám, jehož vznik se obvykle klade kolem roku 1700. Roubená stavba bojkovského typu má tři vnitřní prostory a nízký kamenný základ; mohutná šindelová střecha sjednocuje svatyni, loď i předsíň do kompaktní siluety. Turistické prameny jej uvádějí jako chrám svatého archanděla Michaela. V interiéru zaujme čtyřřadý ikonostas z poloviny 18. století. Chrám obklopuje hřbitov a v areálu stojí dřevěná zvonice. Topoľa je také rodištěm rusínského kněze, spisovatele a národního buditele Alexandra Duchnoviče, který se zde narodil na počátku 19. století. Jeho život a působení připomíná expozice v předsíni chrámu. Stavba tak propojuje sakrální architekturu Karpat s příběhem rusínské kultury v Poloninách."
  },
  "de": {
    "locale": "de_SK",
    "name": "Holzkirche von Topoľa",
    "title": "Holzkirche von Topoľa – karpatische Holzbaukunst | Europe Explorer",
    "description": "Entdecken Sie die griechisch-katholische Holzkirche von Topoľa um 1700, ihre Ikonostase und die Geschichte des ruthenischen Schriftstellers Alexander Duchnovič.",
    "kicker": "Sakrale Holzarchitektur der Karpaten um 1700",
    "lead": "Auf einem Hügel über Topoľa steht eine bemerkenswerte griechisch-katholische Holzkirche. Ihr Blockbau im Bojko-Stil, das Schindeldach und die Ikonostase erzählen von Glauben und ruthenischer Kultur.",
    "support": "Finden Sie die Kirche auf der Europe-Explorer-Karte und entdecken Sie weitere Orte in den Poloniny.",
    "cta": "Kirche auf der Karte entdecken",
    "storyTitle": "Eine Holzkirche über Topoľa",
    "factLabel": "Schon gewusst?",
    "fact": "Seit 2012 erinnert eine Ausstellung im Vorraum an Alexander Duchnovič und die Geschichte der griechisch-katholischen Kirche.",
    "imageAlt": "Griechisch-katholische Holzkirche von Topoľa mit breitem Schindeldach und umgebendem Friedhof",
    "back": "Zurück zur Slowakei",
    "story": "Auf einem Hügel über Topoľa im Nordosten der Slowakei steht eine griechisch-katholische Holzkirche, die meist um 1700 datiert wird. Der dreiräumige Blockbau im Bojko-Stil ruht auf einem niedrigen Steinsockel unter einem breiten Schindeldach. Im Inneren ist die vierreihige Ikonostase aus der Mitte des 18. Jahrhunderts besonders sehenswert. Ein Friedhof umgibt das Gotteshaus; zum Areal gehört ein hölzerner Glockenturm. Topoľa ist der Geburtsort des ruthenischen Priesters und Schriftstellers Alexander Duchnovič, der hier zu Beginn des 19. Jahrhunderts in einer griechisch-katholischen Priesterfamilie zur Welt kam. Eine Ausstellung im Vorraum erinnert an sein Leben und Wirken. Die Kirche verbindet die Holzbaukunst der Karpaten mit der ruthenischen Kultur der Poloniny."
  },
  "en": {
    "locale": "en_SK",
    "name": "Wooden Church of Topoľa",
    "title": "Wooden Church of Topoľa – Carpathian wooden heritage | Europe Explorer",
    "description": "Discover the Greek Catholic wooden church in Topoľa, dating to around 1700, its iconostasis and its links to Rusyn writer Alexander Duchnovič.",
    "kicker": "Carpathian sacred architecture from around 1700",
    "lead": "On a hill above Topoľa stands a remarkable Greek Catholic wooden church. Its Boyko-style log construction, shingle roof and historic iconostasis tell a story of faith and Rusyn culture.",
    "support": "Find the church on the Europe Explorer map and discover more heritage in the Poloniny landscape.",
    "cta": "Explore the church on the map",
    "storyTitle": "A wooden church above Topoľa",
    "factLabel": "Did you know?",
    "fact": "Since 2012, an exhibition in the church porch has explored Alexander Duchnovič and the history of the Greek Catholic Church.",
    "imageAlt": "Greek Catholic wooden church in Topoľa with its broad shingle roof and surrounding cemetery",
    "back": "Back to Slovakia",
    "story": "On a hill above Topoľa in north-eastern Slovakia stands a Greek Catholic wooden church usually dated to around 1700. Built in the Boyko log style, it rests on a low stone foundation and has three interior spaces. Tourist sources identify it as the Church of St Michael the Archangel. Inside, the four-tier iconostasis from the mid-18th century stands out. A cemetery surrounds the church, and a wooden belfry stands nearby. Topoľa is also the birthplace of Alexander Duchnovič, a Rusyn priest and writer born here in the early 19th century into a Greek Catholic priest’s family. An exhibition in the church porch recalls his life and work. The church brings together the wooden architecture of the Carpathians and the history of Rusyn culture in the Poloniny."
  },
  "es": {
    "locale": "es_SK",
    "name": "Iglesia de madera de Topoľa",
    "title": "Iglesia de madera de Topoľa – patrimonio carpático | Europe Explorer",
    "description": "Descubre la iglesia greco-católica de madera de Topoľa, de alrededor de 1700, su iconostasio y su vínculo con el escritor rusino Alexander Duchnovič.",
    "kicker": "Arquitectura sacra carpática de alrededor de 1700",
    "lead": "En una colina sobre Topoľa se alza una notable iglesia greco-católica de madera. Su estructura de tipo boyko, el tejado de tejas y el iconostasio narran la fe y la cultura rusina.",
    "support": "Localiza la iglesia en el mapa de Europe Explorer y descubre otros lugares del paisaje de Poloniny.",
    "cta": "Explorar la iglesia en el mapa",
    "storyTitle": "Una iglesia de madera sobre Topoľa",
    "factLabel": "¿Sabías que…?",
    "fact": "Desde 2012, una exposición en el pórtico recuerda a Alexander Duchnovič y la historia de la Iglesia greco-católica.",
    "imageAlt": "Iglesia greco-católica de madera de Topoľa con amplio tejado de tejas y cementerio alrededor",
    "back": "Volver a Eslovaquia",
    "story": "En una colina sobre Topoľa, en el noreste de Eslovaquia, se alza una iglesia greco-católica de madera que suele fecharse hacia 1700. La construcción de troncos de tipo boyko tiene tres espacios. Las fuentes turísticas la identifican como iglesia de San Miguel Arcángel. En el interior destaca el iconostasio de cuatro niveles, de mediados del siglo XVIII. Un cementerio rodea el templo y el recinto cuenta con un campanario de madera. Topoľa es también el lugar de nacimiento de Alexander Duchnovič, sacerdote rusino y escritor, nacido aquí a comienzos del siglo XIX en la familia de un sacerdote greco-católico. Una exposición en el pórtico recuerda su vida y su obra. La iglesia une la arquitectura sacra de madera de los Cárpatos con la cultura rusina de Poloniny."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Église en bois de Topoľa",
    "title": "Église en bois de Topoľa – patrimoine des Carpates | Europe Explorer",
    "description": "Découvrez l’église gréco-catholique en bois de Topoľa, datant d’environ 1700, son iconostase et son lien avec l’écrivain ruthène Alexander Duchnovič.",
    "kicker": "Architecture sacrée des Carpates vers 1700",
    "lead": "Sur une colline au-dessus de Topoľa se dresse une remarquable église gréco-catholique en bois. Sa structure en rondins de type boyko, son toit de bardeaux et son iconostase racontent la foi et la culture ruthènes.",
    "support": "Repérez l’église sur la carte Europe Explorer et découvrez d’autres lieux du paysage des Poloniny.",
    "cta": "Explorer l’église sur la carte",
    "storyTitle": "Une église en bois au-dessus de Topoľa",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis 2012, une exposition dans le porche évoque Alexander Duchnovič et l’histoire de l’Église gréco-catholique.",
    "imageAlt": "Église gréco-catholique en bois de Topoľa avec son large toit de bardeaux et le cimetière alentour",
    "back": "Retour en Slovaquie",
    "story": "Sur une colline au-dessus de Topoľa, dans le nord-est de la Slovaquie, se dresse une église gréco-catholique en bois généralement datée d’environ 1700. Le bâtiment en rondins de type boyko compte trois espaces sous un toit de bardeaux. Les sources touristiques la présentent comme l’église Saint-Michel-Archange. À l’intérieur, l’iconostase à quatre registres du milieu du XVIIIe siècle retient l’attention. Un cimetière entoure l’église et un clocher en bois se trouve dans l’enceinte. Topoľa est le lieu de naissance d’Alexander Duchnovič, prêtre ruthène et écrivain, né ici au début du XIXe siècle dans une famille de prêtres gréco-catholiques. Une exposition dans le porche évoque sa vie et son œuvre. L’édifice relie l’architecture en bois des Carpates à la culture ruthène des Poloniny."
  },
  "it": {
    "locale": "it_SK",
    "name": "Chiesa lignea di Topoľa",
    "title": "Chiesa lignea di Topoľa – patrimonio dei Carpazi | Europe Explorer",
    "description": "Scopri la chiesa greco-cattolica in legno di Topoľa, datata intorno al 1700, la sua iconostasi e il legame con lo scrittore ruteno Alexander Duchnovič.",
    "kicker": "Architettura sacra dei Carpazi intorno al 1700",
    "lead": "Su una collina sopra Topoľa sorge una notevole chiesa greco-cattolica in legno. La struttura boiko, il tetto in scandole e l’iconostasi raccontano la fede e la cultura rutena.",
    "support": "Individua la chiesa sulla mappa di Europe Explorer e scopri altri luoghi nel paesaggio dei Poloniny.",
    "cta": "Esplora la chiesa sulla mappa",
    "storyTitle": "Una chiesa lignea sopra Topoľa",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 2012, una mostra nel vestibolo racconta Alexander Duchnovič e la storia della Chiesa greco-cattolica.",
    "imageAlt": "Chiesa greco-cattolica in legno di Topoľa con ampio tetto in scandole e cimitero circostante",
    "back": "Torna alla Slovacchia",
    "story": "Su una collina sopra Topoľa, nella Slovacchia nord-orientale, sorge una chiesa greco-cattolica in legno generalmente datata intorno al 1700. La struttura a tronchi di tipo boiko comprende tre ambienti sotto un tetto in scandole. Le fonti turistiche la identificano come chiesa di San Michele Arcangelo. All’interno spicca l’iconostasi a quattro ordini della metà del XVIII secolo. Un cimitero circonda la chiesa e nel complesso si trova un campanile in legno. Topoľa è anche il luogo natale di Alexander Duchnovič, sacerdote ruteno e scrittore, nato qui all’inizio del XIX secolo in una famiglia di sacerdoti greco-cattolici. Una mostra nel vestibolo ricorda la sua vita e la sua attività. La chiesa unisce l’architettura lignea dei Carpazi alla cultura rutena dei Poloniny."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Houten kerk van Topoľa",
    "title": "Houten kerk van Topoľa – Karpatisch erfgoed | Europe Explorer",
    "description": "Ontdek de Grieks-katholieke houten kerk van Topoľa uit circa 1700, de iconostase en de band met de Roetheense schrijver Alexander Duchnovič.",
    "kicker": "Karpatische sacrale houtbouw rond 1700",
    "lead": "Op een heuvel boven Topoľa staat een bijzondere Grieks-katholieke houten kerk. De Boyko-bouwstijl, het dak met houten spanen en de iconostase vertellen over geloof en Roetheense cultuur.",
    "support": "Vind de kerk op de Europe Explorer-kaart en ontdek meer erfgoed in het landschap van Poloniny.",
    "cta": "Ontdek de kerk op de kaart",
    "storyTitle": "Een houten kerk boven Topoľa",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 2012 vertelt een tentoonstelling in de voorhal over Alexander Duchnovič en de geschiedenis van de Grieks-katholieke Kerk.",
    "imageAlt": "Grieks-katholieke houten kerk van Topoľa met breed dak van houten dakspanen en omliggende begraafplaats",
    "back": "Terug naar Slowakije",
    "story": "Op een heuvel boven Topoľa in het noordoosten van Slowakije staat een Grieks-katholieke houten kerk die meestal rond 1700 wordt gedateerd. Het gebouw in Boyko-stijl heeft drie ruimten en een breed dak met houten dakspanen. Toeristische bronnen noemen het de kerk van de aartsengel Michaël. Binnen valt de vierdelige iconostase uit het midden van de achttiende eeuw op. Rond de kerk ligt een begraafplaats met een houten klokkentoren. Topoľa is ook de geboorteplaats van Alexander Duchnovič, een Roetheense priester en schrijver die hier aan het begin van de negentiende eeuw in een Grieks-katholiek priestergezin werd geboren. Een tentoonstelling in de voorhal vertelt over zijn leven en werk. De kerk verbindt de houten architectuur van de Karpaten met de Roetheense cultuur van Poloniny."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Drevený chrám Topoľa', 'Chrám svätého Michala Archanjela', 'Church of St Michael the Archangel, Topoľa', 'Chrám Stretnutia Pána so Simeonom'], containedInPlace: { '@type': 'Place', name: 'Topoľa, Snina District, Prešov Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.0442, longitude: 22.3567 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION.route }, { '@type': 'ListItem', position: 3, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1920"><meta property="og:image:height" content="2566"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1920" height="2566" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
