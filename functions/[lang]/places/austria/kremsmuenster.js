import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/kremsmuenster'
const DESTINATION_ID = 'at-kremsmuenster'
const CENTER = { lat: '48.054806', lon: '14.129917', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_image_of_Kremsm%C3%BCnster_Abbey_%28view_from_the_southeast%29.jpg?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Aerial_image_of_Kremsm%C3%BCnster_Abbey_%28view_from_the_southeast%29.jpg",
  "author": "Carsten Steger",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 620
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Kremsmünster – benediktinské opatství a barokní poklady | Europe Explorer",
    "description": "Objevte Kremsmünster v Horním Rakousku: opatství založené roku 777, Tassilův kalich a historickou hvězdárnu.",
    "kicker": "Městečko ve stínu tisíciletého kláštera",
    "lead": "Kremsmünster vyrůstá kolem benediktinského opatství založeného roku 777. Stift Kremsmünster spojuje barokní architekturu, vzácné umělecké poklady a mimořádnou hvězdárnu.",
    "support": "Na mapě Europe Exploreru prozkoumáte klášterní areál, historické centrum i další místa Horního Rakouska.",
    "cta": "Prozkoumat Kremsmünster na mapě",
    "storyTitle": "Klášter, který dal místu jméno i dějiny",
    "factLabel": "Věděli jste?",
    "fact": "Stift Kremsmünster založil bavorský vévoda Tassilo III. roku 777; tržní práva získala obec až roku 1489.",
    "imageAlt": "Letecký pohled na benediktinské opatství Stift Kremsmünster s historickou hvězdárnou",
    "back": "Zpět na Europe Explorer",
    "story": "Příběh Kremsmünsteru se začal psát roku 777, kdy bavorský vévoda Tassilo III. založil benediktinský klášter na východním okraji svého vévodství. Pozdější legenda spojuje založení se smrtí jeho syna Guntera při lovu, dějiny opatství jsou však mnohem širší. Po staletí klášter utvářel zdejší krajinu, farnosti i vzdělávání. Vedle něj vyrostla osada, které císař Fridrich III. roku 1489 udělil tržní práva. Stift Kremsmünster dnes patří k nejvýznamnějším barokním klášterním areálům Rakouska. Mezi jeho poklady patří Tassilův kalich, historická knihovna, císařský sál a Fischkalter. Výraznou siluetou je hvězdárna, postavená v letech 1749–1758 jako vědecké univerzální muzeum. Kremsmünster tak spojuje živou benediktinskou tradici s architekturou, uměním a dějinami vědy."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Kremsmünster – Benediktinerstift und barocke Schätze | Europe Explorer",
    "description": "Entdecken Sie Kremsmünster in Oberösterreich: das 777 gegründete Benediktinerstift, den Tassilokelch und die historische Sternwarte.",
    "kicker": "Ein Markt im Schatten eines jahrhundertealten Klosters",
    "lead": "Kremsmünster ist eng mit seinem 777 gegründeten Benediktinerstift verbunden. Die Anlage vereint barocke Architektur, bedeutende Kunstschätze und eine außergewöhnliche Sternwarte.",
    "support": "Entdecken Sie das Stift, den historischen Ortskern und weitere Ziele in Oberösterreich auf der Europe-Explorer-Karte.",
    "cta": "Kremsmünster auf der Karte entdecken",
    "storyTitle": "Ein Kloster prägt einen Ort",
    "factLabel": "Schon gewusst?",
    "fact": "Das Stift Kremsmünster wurde 777 von Herzog Tassilo III. gegründet; das Marktrecht erhielt der Ort erst 1489.",
    "imageAlt": "Luftaufnahme des Benediktinerstifts Kremsmünster mit der historischen Sternwarte",
    "back": "Zurück zu Europe Explorer",
    "story": "Kremsmünsters Geschichte begann 777, als der bayerische Herzog Tassilo III. ein Benediktinerkloster gründete. Über Jahrhunderte prägte das Kloster die Landschaft, Pfarren und das Bildungswesen. Neben dem Stift entwickelte sich eine Siedlung, der Kaiser Friedrich III. 1489 das Marktrecht verlieh. Heute zählt das Benediktinerstift zu Österreichs bedeutendsten barocken Klosteranlagen. Zu seinen Schätzen gehören der Tassilo-Liutpirc-Kelch, die historische Bibliothek, der Kaisersaal und der Fischkalter. Die Sternwarte, 1749 bis 1758 als wissenschaftliches Universalmuseum errichtet, prägt die Silhouette. Kremsmünster verbindet benediktinische Tradition mit Architektur, Kunst und Wissenschaftsgeschichte."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Kremsmünster – a Benedictine abbey and Baroque treasures | Europe Explorer",
    "description": "Discover Kremsmünster in Upper Austria, home to an abbey founded in 777, the Tassilo Chalice and a historic observatory.",
    "kicker": "A market town shaped by an ancient abbey",
    "lead": "Kremsmünster grew alongside a Benedictine abbey founded in 777. Its monumental complex brings together Baroque architecture, remarkable art treasures and a historic observatory.",
    "support": "Explore the abbey, the historic town centre and other destinations in Upper Austria with the Europe Explorer map.",
    "cta": "Explore Kremsmünster on the map",
    "storyTitle": "The monastery that shaped a town",
    "factLabel": "Did you know?",
    "fact": "Bavarian Duke Tassilo III founded Kremsmünster Abbey in 777; the settlement received market rights in 1489.",
    "imageAlt": "Aerial view of Kremsmünster Benedictine Abbey and its historic observatory",
    "back": "Back to Europe Explorer",
    "story": "Kremsmünster’s story began in 777, when Tassilo III, Duke of Bavaria, founded a Benedictine monastery. For centuries, the monastery shaped the landscape, parishes and education of the area. A settlement grew beside it and received market rights from Emperor Frederick III in 1489. Today, Kremsmünster Abbey is among Austria’s most significant Baroque monastic complexes. Its treasures include the Tassilo-Liutpirc chalice, a historic library, the Imperial Hall and the remarkable Fischkalter. The observatory, built between 1749 and 1758 as a universal science museum, gives the complex its distinctive skyline. Kremsmünster unites Benedictine tradition with architecture, art and the history of science."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Kremsmünster – abadía benedictina y tesoros barrocos | Europe Explorer",
    "description": "Descubre Kremsmünster, en Alta Austria: una abadía fundada en 777, el cáliz de Tasilón y un observatorio histórico.",
    "kicker": "Una villa marcada por una abadía milenaria",
    "lead": "Kremsmünster creció junto a una abadía benedictina fundada en 777. Su conjunto monumental reúne arquitectura barroca, valiosos tesoros artísticos y un observatorio histórico.",
    "support": "Explora la abadía, el centro histórico y otros destinos de Alta Austria con el mapa de Europe Explorer.",
    "cta": "Explorar Kremsmünster en el mapa",
    "storyTitle": "El monasterio que dio forma a la localidad",
    "factLabel": "¿Sabías que…?",
    "fact": "El duque bávaro Tasilón III fundó la abadía en 777; la localidad obtuvo derechos de mercado en 1489.",
    "imageAlt": "Vista aérea de la abadía benedictina de Kremsmünster y su observatorio histórico",
    "back": "Volver a Europe Explorer",
    "story": "La historia de Kremsmünster comenzó en 777, cuando el duque bávaro Tasilón III fundó un monasterio benedictino. Durante siglos, el monasterio dio forma al paisaje, las parroquias y la educación y vida diaria de la comarca. Junto a sus muros creció un núcleo que recibió derechos de mercado del emperador Federico III en 1489. Hoy, la abadía es uno de los conjuntos monásticos barrocos más importantes de Austria. Entre sus tesoros destacan el cáliz de Tasilón, la biblioteca histórica, la Sala Imperial y el Fischkalter. El observatorio, construido entre 1749 y 1758 como museo universal de ciencia, define la silueta del conjunto. Kremsmünster une tradición benedictina, arquitectura, arte e historia científica."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Kremsmünster – abbaye bénédictine et trésors baroques | Europe Explorer",
    "description": "Découvrez Kremsmünster en Haute-Autriche : son abbaye fondée en 777, le calice de Tassilon et son observatoire historique.",
    "kicker": "Un bourg façonné par une abbaye millénaire",
    "lead": "Kremsmünster s’est développé autour d’une abbaye bénédictine fondée en 777. Son ensemble monumental réunit architecture baroque, trésors artistiques et observatoire historique.",
    "support": "Explorez l’abbaye, le centre historique et d’autres lieux de Haute-Autriche avec la carte Europe Explorer.",
    "cta": "Explorer Kremsmünster sur la carte",
    "storyTitle": "Le monastère qui a façonné le bourg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le duc de Bavière Tassilon III fonda l’abbaye en 777 ; le bourg obtint ses droits de marché en 1489.",
    "imageAlt": "Vue aérienne de l’abbaye bénédictine de Kremsmünster et de son observatoire historique",
    "back": "Retour à Europe Explorer",
    "story": "L’histoire de Kremsmünster commence en 777, lorsque le duc de Bavière Tassilon III fonde une abbaye bénédictine. Pendant des siècles, le monastère a façonné le paysage, les paroisses et l’éducation des environs. Un bourg s’est développé à ses côtés et a reçu ses droits de marché de l’empereur Frédéric III en 1489. Aujourd’hui, l’abbaye compte parmi les grands ensembles monastiques baroques d’Autriche. Ses trésors comprennent le calice de Tassilon, une bibliothèque historique, la salle impériale et le Fischkalter. L’observatoire, construit de 1749 à 1758 comme musée universel des sciences, marque la silhouette du site. Kremsmünster associe tradition bénédictine, architecture, art et histoire des sciences."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Kremsmünster – abbazia benedettina e tesori barocchi | Europe Explorer",
    "description": "Scopri Kremsmünster, in Alta Austria: l’abbazia fondata nel 777, il calice di Tassilone e l’antico osservatorio.",
    "kicker": "Un borgo plasmato da un’abbazia millenaria",
    "lead": "Kremsmünster è cresciuta accanto a un’abbazia benedettina fondata nel 777. Il complesso monumentale riunisce architettura barocca, tesori artistici e un osservatorio storico.",
    "support": "Esplora l’abbazia, il centro storico e altre destinazioni dell’Alta Austria con la mappa di Europe Explorer.",
    "cta": "Esplora Kremsmünster sulla mappa",
    "storyTitle": "Il monastero che ha plasmato il borgo",
    "factLabel": "Lo sapevi?",
    "fact": "Il duca di Baviera Tassilone III fondò l’abbazia nel 777; il borgo ottenne i diritti di mercato nel 1489.",
    "imageAlt": "Veduta aerea dell’abbazia benedettina di Kremsmünster e del suo osservatorio storico",
    "back": "Torna a Europe Explorer",
    "story": "La storia di Kremsmünster iniziò nel 777, quando il duca di Baviera Tassilone III fondò un monastero benedettino. Per secoli il monastero ha plasmato il paesaggio, le parrocchie e l’istruzione della zona. Accanto all’abbazia crebbe un insediamento che ricevette i diritti di mercato dall’imperatore Federico III nel 1489. Oggi il monastero è uno dei complessi barocchi più importanti dell’Austria. Tra i suoi tesori figurano il calice di Tassilone, la biblioteca storica, la Sala imperiale e il Fischkalter. L’osservatorio, costruito tra il 1749 e il 1758 come museo universale della scienza, caratterizza il profilo del complesso. Kremsmünster unisce tradizione benedettina, architettura, arte e storia scientifica."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Kremsmünster – benedictijnerabdij en barokke schatten | Europe Explorer",
    "description": "Ontdek Kremsmünster in Opper-Oostenrijk: de abdij uit 777, de Tassilo-beker en de historische sterrenwacht.",
    "kicker": "Een marktstad gevormd door een eeuwenoude abdij",
    "lead": "Kremsmünster groeide rond een benedictijnerabdij die in 777 werd gesticht. Het monumentale complex verenigt barokke architectuur, bijzondere kunstschatten en een historische sterrenwacht.",
    "support": "Verken de abdij, het historische centrum en andere bestemmingen in Opper-Oostenrijk met de Europe Explorer-kaart.",
    "cta": "Ontdek Kremsmünster op de kaart",
    "storyTitle": "Het klooster dat de plaats vormde",
    "factLabel": "Wist je dat?",
    "fact": "De Beierse hertog Tassilo III stichtte de abdij in 777; de plaats kreeg pas in 1489 marktrechten.",
    "imageAlt": "Luchtfoto van de benedictijnerabdij Kremsmünster met de historische sterrenwacht",
    "back": "Terug naar Europe Explorer",
    "story": "De geschiedenis van Kremsmünster begon in 777, toen de Beierse hertog Tassilo III een benedictijner klooster stichtte. Eeuwenlang bepaalde het klooster het landschap, de parochies en het onderwijs in de omgeving. Naast de abdij groeide een nederzetting die in 1489 marktrechten kreeg van keizer Frederik III. Tegenwoordig behoort de abdij tot de belangrijkste barokke kloostercomplexen van Oostenrijk. Tot de schatten behoren de Tassilo-beker, de historische bibliotheek, de Keizerzaal en de Fischkalter. De sterrenwacht, gebouwd tussen 1749 en 1758 als universeel wetenschapsmuseum, bepaalt het silhouet. Kremsmünster verbindt benedictijnse traditie met architectuur, kunst en wetenschapsgeschiedenis."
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Kremsmünster</span></nav>'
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
      name: 'Kremsmünster',
      alternateName: ['Stift Kremsmünster', 'Kremsmünster Abbey'],
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region, containedInPlace: { '@type': 'Country', name: t.country } },
      geo: { '@type': 'GeoCoordinates', latitude: 48.054806, longitude: 14.129917 },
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
        { '@type': 'ListItem', position: 3, name: 'Kremsmünster', item: canonical }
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Kremsmünster</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
