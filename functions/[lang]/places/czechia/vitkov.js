import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vitkov'
const CENTER = { lat: '49.774103', lon: '17.755808', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/V%C3%ADtkov%2C_kostel_Nanebevzet%C3%AD_Panny_Marie.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:V%C3%ADtkov,_kostel_Nanebevzet%C3%AD_Panny_Marie.jpg",
  "author": "Sovicka169",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Vítkov – město na prahu Nízkého Jeseníku a hrad Vikštejn | Europe Explorer",
    "description": "Poznejte Vítkov: novogotický kostel Nanebevzetí Panny Marie, starý hřbitovní kostel a zříceninu hradu Vikštejn nad údolím Moravice.",
    "kicker": "Město v krajině Vítkovské vrchoviny",
    "lead": "Vítkov spojuje výraznou novogotickou dominantu, stopy středověkého panství a zvlněnou krajinu na pomezí Slezska a Nízkého Jeseníku.",
    "support": "Prozkoumejte Vítkov a okolní údolí Moravice na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vítkov na mapě",
    "storyTitle": "Město, které vyrostlo pod hradem Vikštejnem",
    "factLabel": "Věděli jste?",
    "fact": "Ve Vítkově se 3. července 1950 narodil Jan Zajíc, který se v únoru 1969 stal symbolem protestu proti okupaci Československa.",
    "imageAlt": "Novogotický farní kostel Nanebevzetí Panny Marie ve Vítkově",
    "back": "Zpět na Europe Explorer",
    "story": "Vítkov vyrostl na hřebeni Vítkovské vrchoviny, na pomezí Slezska a Nízkého Jeseníku. Podle tradice vznikl ve druhé polovině 13. století spolu s hradem Vikštejnem, který založil Vítek z Kravař; první písemná zmínka o městě pochází z roku 1301. Král Ludvík Jagellonský udělil Vítkovu roku 1523 právo pořádat výroční trh a po staletí se tu dařilo řemeslům i obchodu. Dnešní siluetu města určuje novogotický kostel Nanebevzetí Panny Marie, stavěný v letech 1910 až 1914 a vysvěcený roku 1918. Starší hřbitovní kostel připomíná dobu před velkou přestavbou města. Nedaleko se nad údolím Moravice zvedá zřícenina Vikštejna, opuštěná roku 1776. Vítkov tak spojuje živé malé město, výraznou sakrální architekturu a krajinu, která zve k objevování údolí, lesů i stop dávného panství."
  },
  "de": {
    "locale": "de_DE",
    "title": "Vítkov – Kleinstadt am Niederen Gesenke und Burg Vikštejn | Europe Explorer",
    "description": "Entdecken Sie Vítkov mit der neugotischen Kirche Mariä Himmelfahrt, der alten Friedhofskirche und der Burgruine Vikštejn.",
    "kicker": "Eine Stadt in der Hügellandschaft von Vítkov",
    "lead": "Vítkov verbindet eine markante neugotische Kirche, Spuren einer mittelalterlichen Herrschaft und die Landschaft am Rand des Niederen Gesenkes.",
    "support": "Entdecken Sie Vítkov und das Tal der Moravice auf der Europe-Explorer-Karte.",
    "cta": "Vítkov auf der Karte entdecken",
    "storyTitle": "Eine Stadt im Schatten der Burg Vikštejn",
    "factLabel": "Schon gewusst?",
    "fact": "Jan Zajíc, ein Symbol des Protests gegen die Besetzung der Tschechoslowakei, wurde am 3. Juli 1950 in Vítkov geboren.",
    "imageAlt": "Neugotische Pfarrkirche Mariä Himmelfahrt in Vítkov",
    "back": "Zurück zu Europe Explorer",
    "story": "Vítkov liegt auf der Vítkovská vrchovina am Übergang von Schlesien zum Niederen Gesenke. Der Überlieferung nach entstand der Ort in der zweiten Hälfte des 13. Jahrhunderts zusammen mit der Burg Vikštejn, gegründet von Vítek von Kravaře. Die erste schriftliche Erwähnung stammt aus dem Jahr 1301. 1523 verlieh König Ludwig II. Vítkov das Recht auf einen Jahrmarkt; Handwerk und Handel prägten die Stadt. Das Stadtbild bestimmt die neugotische Kirche Mariä Himmelfahrt, erbaut von 1910 bis 1914 und geweiht 1918. Die ältere Friedhofskirche erinnert an frühere Zeiten. Nahe der Stadt erhebt sich über dem Tal der Moravice die Ruine der Burg Vikštejn, die 1776 aufgegeben wurde. Vítkov verbindet eine Kleinstadt mit markanter Sakralarchitektur und bewaldeten Hügeln und Flusstälern."
  },
  "en": {
    "locale": "en_US",
    "title": "Vítkov – a historic town on the edge of the Nízký Jeseník | Europe Explorer",
    "description": "Discover Vítkov, its Neo-Gothic Church of the Assumption, historic cemetery church and the ruins of Vikštejn Castle above the Moravice valley.",
    "kicker": "A town in the rolling Vítkov Highlands",
    "lead": "Vítkov brings together a striking Neo-Gothic landmark, traces of a medieval estate and the wooded landscapes of the Silesian foothills.",
    "support": "Explore Vítkov and the Moravice valley on the Europe Explorer map.",
    "cta": "Explore Vítkov on the map",
    "storyTitle": "A town shaped by the story of Vikštejn Castle",
    "factLabel": "Did you know?",
    "fact": "Jan Zajíc, remembered for his protest against the occupation of Czechoslovakia, was born in Vítkov on 3 July 1950.",
    "imageAlt": "Neo-Gothic parish Church of the Assumption of the Virgin Mary in Vítkov",
    "back": "Back to Europe Explorer",
    "story": "Vítkov stands on the Vítkov Highlands, where Silesia meets the Nízký Jeseník foothills. Tradition says it was founded in the second half of the thirteenth century alongside Vikštejn Castle, established by Vítek of Kravaře. Its first written record dates from 1301. In 1523, King Louis II granted Vítkov the right to hold an annual fair, and crafts and trade shaped local life. The skyline is defined by the Neo-Gothic Church of the Assumption, built between 1910 and 1914 and consecrated in 1918. The older cemetery church recalls an earlier chapter. Nearby, the ruins of Vikštejn Castle rise above the Moravice valley; the stronghold was abandoned in 1776. Vítkov combines a small historic town, distinctive church architecture and wooded hills and river valleys."
  },
  "es": {
    "locale": "es_ES",
    "title": "Vítkov – una ciudad histórica al pie de Nízký Jeseník | Europe Explorer",
    "description": "Descubre Vítkov, su iglesia neogótica de la Asunción, el antiguo templo del cementerio y las ruinas del castillo de Vikštejn.",
    "kicker": "Una ciudad entre las colinas de Vítkov",
    "lead": "Vítkov reúne un destacado templo neogótico, huellas de un señorío medieval y los paisajes boscosos de las estribaciones de Silesia.",
    "support": "Explora Vítkov y el valle del río Moravice en el mapa de Europe Explorer.",
    "cta": "Explorar Vítkov en el mapa",
    "storyTitle": "Una ciudad ligada a la historia del castillo de Vikštejn",
    "factLabel": "¿Sabías que…?",
    "fact": "Jan Zajíc, símbolo de la protesta contra la ocupación de Checoslovaquia, nació en Vítkov el 3 de julio de 1950.",
    "imageAlt": "Iglesia parroquial neogótica de la Asunción de la Virgen María en Vítkov",
    "back": "Volver a Europe Explorer",
    "story": "Vítkov se alza en las colinas de Vítkov, donde Silesia se encuentra con las estribaciones de Nízký Jeseník. Según la tradición, nació en la segunda mitad del siglo XIII junto al castillo de Vikštejn, fundado por Vítek de Kravaře. La primera mención escrita data de 1301. En 1523, el rey Luis II concedió a la ciudad el derecho a celebrar una feria anual; la artesanía y el comercio marcaron su vida. El perfil está dominado por la iglesia neogótica de la Asunción, construida entre 1910 y 1914 y consagrada en 1918. La iglesia del antiguo cementerio recuerda otra etapa. Cerca, las ruinas de Vikštejn se elevan sobre el valle del río Moravice; la fortaleza fue abandonada en 1776. Vítkov reúne una pequeña ciudad histórica, arquitectura religiosa singular y paisajes de bosques y valles."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Vítkov – une ville historique aux portes du Nízký Jeseník | Europe Explorer",
    "description": "Découvrez Vítkov, son église néogothique de l’Assomption, son ancienne église du cimetière et les ruines du château de Vikštejn.",
    "kicker": "Une ville dans les collines de Vítkov",
    "lead": "Vítkov associe une église néogothique remarquable, les traces d’un ancien domaine seigneurial et les paysages boisés des contreforts silésiens.",
    "support": "Explorez Vítkov et la vallée de la Moravice sur la carte Europe Explorer.",
    "cta": "Explorer Vítkov sur la carte",
    "storyTitle": "Une ville liée à l’histoire du château de Vikštejn",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jan Zajíc, figure de la protestation contre l’occupation de la Tchécoslovaquie, est né à Vítkov le 3 juillet 1950.",
    "imageAlt": "Église paroissiale néogothique de l’Assomption de la Vierge Marie à Vítkov",
    "back": "Retour à Europe Explorer",
    "story": "Vítkov se trouve sur la Vítkovská vrchovina, entre la Silésie et les contreforts du Nízký Jeseník. Selon la tradition, la ville serait née dans la seconde moitié du XIIIe siècle avec le château de Vikštejn, fondé par Vítek de Kravaře. Sa première mention écrite date de 1301. En 1523, le roi Louis II lui accorda le droit d’organiser une foire annuelle ; artisanat et commerce ont marqué la vie locale. La silhouette est dominée par l’église néogothique de l’Assomption, construite de 1910 à 1914 et consacrée en 1918. L’ancienne église du cimetière rappelle une autre époque. À proximité, les ruines de Vikštejn surplombent la vallée de la Moravice ; la forteresse fut abandonnée en 1776. Vítkov associe une petite ville vivante, une architecture remarquable et des paysages de forêts et de vallées."
  },
  "it": {
    "locale": "it_IT",
    "title": "Vítkov – una città storica ai piedi del Nízký Jeseník | Europe Explorer",
    "description": "Scopri Vítkov, la chiesa neogotica dell’Assunzione, l’antica chiesa del cimitero e le rovine del castello di Vikštejn.",
    "kicker": "Una città tra le colline di Vítkov",
    "lead": "Vítkov unisce una notevole chiesa neogotica, le tracce di un antico dominio medievale e i paesaggi boscosi della Slesia.",
    "support": "Esplora Vítkov e la valle della Moravice sulla mappa di Europe Explorer.",
    "cta": "Esplora Vítkov sulla mappa",
    "storyTitle": "Una città legata alla storia del castello di Vikštejn",
    "factLabel": "Lo sapevate?",
    "fact": "Jan Zajíc, ricordato per la protesta contro l’occupazione della Cecoslovacchia, nacque a Vítkov il 3 luglio 1950.",
    "imageAlt": "Chiesa parrocchiale neogotica dell’Assunzione della Vergine Maria a Vítkov",
    "back": "Torna a Europe Explorer",
    "story": "Vítkov sorge sulle alture della Vítkovská vrchovina, tra la Slesia e i rilievi del Nízký Jeseník. Secondo la tradizione, nacque nella seconda metà del XIII secolo insieme al castello di Vikštejn, fondato da Vítek di Kravaře. La prima testimonianza scritta risale al 1301. Nel 1523 il re Luigi II concesse alla città il diritto di tenere una fiera annuale; artigianato e commercio ne segnarono la vita per secoli. Il profilo è dominato dalla chiesa neogotica dell’Assunzione, costruita tra il 1910 e il 1914 e consacrata nel 1918. La chiesa del cimitero ricorda una fase precedente. Poco lontano, le rovine di Vikštejn si ergono sopra la valle della Moravice; la fortezza fu abbandonata nel 1776. Vítkov unisce una piccola città storica, architettura sacra distintiva e paesaggi di boschi e vallate."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Vítkov – een historische stad aan de voet van het Nízký Jeseník | Europe Explorer",
    "description": "Ontdek Vítkov met de neogotische Kerk van Maria-Tenhemelopneming, de oude begraafplaatskerk en de ruïnes van kasteel Vikštejn.",
    "kicker": "Een stad in het heuvelgebied van Vítkov",
    "lead": "Vítkov verbindt een markante neogotische kerk, sporen van een middeleeuws landgoed en de bosrijke heuvels van Silezië.",
    "support": "Ontdek Vítkov en het dal van de Moravice op de kaart van Europe Explorer.",
    "cta": "Ontdek Vítkov op de kaart",
    "storyTitle": "Een stad met een geschiedenis rond kasteel Vikštejn",
    "factLabel": "Wist je dat?",
    "fact": "Jan Zajíc, bekend om zijn protest tegen de bezetting van Tsjechoslowakije, werd op 3 juli 1950 in Vítkov geboren.",
    "imageAlt": "Neogotische parochiekerk van Maria-Tenhemelopneming in Vítkov",
    "back": "Terug naar Europe Explorer",
    "story": "Vítkov ligt op de Vítkovská vrchovina, waar Silezië overgaat in de uitlopers van het Nízký Jeseník. Volgens de overlevering ontstond de plaats in de tweede helft van de dertiende eeuw samen met kasteel Vikštejn, gesticht door Vítek van Kravaře. De eerste schriftelijke vermelding dateert uit 1301. In 1523 verleende koning Lodewijk II Vítkov het recht op een jaarmarkt; ambachten en handel bepaalden het leven. De skyline wordt beheerst door de neogotische Kerk van de Maria-Tenhemelopneming, gebouwd tussen 1910 en 1914 en ingewijd in 1918. De begraafplaatskerk herinnert aan vroeger. Vlakbij rijzen de ruïnes van Vikštejn boven het dal van de Moravice uit; het kasteel werd in 1776 verlaten. Vítkov verbindt een kleine stad, kerkarchitectuur en een landschap van bossen en rivierdalen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Vítkov</span></nav>'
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
      name: 'Vítkov',
      alternateName: ['Wigstadtl'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.774103, longitude: 17.755808 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Vítkov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-vitkov')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Vítkov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="800" height="600" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Independent small-city destination: no municipal parent page or child destination pages are generated.
