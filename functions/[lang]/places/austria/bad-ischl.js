import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-ischl'
const DESTINATION_ID = 'at-bad-ischl'
const CENTER = { lat: '47.711186', lon: '13.623425', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Bad_Ischl_-_Trinkhalle.JPG/1280px-Bad_Ischl_-_Trinkhalle.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Ischl_-_Trinkhalle.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 835
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Bad Ischl – císařské lázně a kulturní srdce Salzkammergutu | Europe Explorer",
    "description": "Objevte Bad Ischl v Horním Rakousku: klasicistní Trinkhalle, císařskou Kaiservilla a lázeňskou historii údolí Traun.",
    "kicker": "Císařské letní sídlo s příběhem soli a lázní",
    "lead": "Bad Ischl spojuje lázeňskou eleganci s císařskou historií. V centru stojí klasicistní Trinkhalle, zatímco nedaleká Kaiservilla připomíná léta, kdy zde trávil léto František Josef I.",
    "support": "Prozkoumejte historické centrum, Trinkhalle i císařské památky na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Ischl na mapě",
    "storyTitle": "Od solankových lázní k císařskému letnímu sídlu",
    "factLabel": "Věděli jste?",
    "fact": "Trinkhalle vznikla v letech 1829–1831 jako lázeňský dům pro solankové koupele; dnes slouží jako kulturní centrum a turistické informační místo.",
    "imageAlt": "Klasicistní Trinkhalle s bílým sloupovým průčelím na náměstí Auböckplatz v Bad Ischlu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Bad Ischl v údolí řeky Traun je písemně doloženo od roku 1262, jeho pozdější podobu však zásadně změnila sůl. Roku 1823 zde lékaři Josef Götz a Franz Wirer zavedli první koupele v solance a z malého trhu se rychle stalo proslulé lázeňské středisko. Jeho symbolem je klasicistní Trinkhalle, postavená v letech 1829–1831 jako lázeňský dům. Od roku 1849 do roku 1914 trávil v Ischlu léto císař František Josef I. Roku 1853 se zde zasnoubil s Alžbětou Bavorskou a v Kaiservilla později podepsal manifest z 28. července 1914. Císařskou éru připomínají vily, parky i elegantní ulice. Kulturní tvář města dotváří také odkaz skladatele Franze Lehára. Bad Ischl tak spojuje solnou historii, architekturu lázeňské éry a tradice Salzkammergutu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Bad Ischl – kaiserliche Kurstadt im Salzkammergut | Europe Explorer",
    "description": "Entdecken Sie Bad Ischl in Oberösterreich: die klassizistische Trinkhalle, die Kaiservilla und die Geschichte des traditionsreichen Kurortes.",
    "kicker": "Kaiserliche Sommerfrische zwischen Salz und Kultur",
    "lead": "Bad Ischl verbindet die Eleganz eines traditionsreichen Kurortes mit kaiserlicher Geschichte. Im Zentrum steht die klassizistische Trinkhalle; die nahe Kaiservilla erinnert an die Sommer Kaiser Franz Josephs I.",
    "support": "Entdecken Sie die Altstadt, die Trinkhalle und die kaiserlichen Orte auf der Europe-Explorer-Karte.",
    "cta": "Bad Ischl auf der Karte entdecken",
    "storyTitle": "Vom Solebad zur kaiserlichen Sommerresidenz",
    "factLabel": "Schon gewusst?",
    "fact": "Die Trinkhalle wurde 1829–1831 als Solebadeanstalt errichtet und beherbergt heute unter anderem die Tourismusinformation.",
    "imageAlt": "Klassizistische Trinkhalle mit weißer Säulenfassade am Auböckplatz in Bad Ischl",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Bad Ischl im Tal der Traun ist seit 1262 urkundlich belegt, doch vor allem das Salz prägte den Ort. 1823 richteten die Ärzte Josef Götz und Franz Wirer hier die ersten Solebäder ein. Aus dem Markt wurde rasch ein bekannter Kurort. Ein Wahrzeichen ist die klassizistische Trinkhalle, 1829 bis 1831 als Badeanstalt erbaut. Von 1849 bis 1914 verbrachte Kaiser Franz Joseph I. seine Sommer in Ischl. 1853 verlobte er sich hier mit Elisabeth von Bayern; in der Kaiservilla unterzeichnete er am 28. Juli 1914 das Manifest „An meine Völker“. Villen, Parks und elegante Straßen erinnern an die kaiserliche Epoche. Auch das Erbe des Komponisten Franz Lehár prägt das Kulturleben. Bad Ischl verbindet Salzgeschichte, Kurarchitektur und die Traditionen des Salzkammerguts."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Bad Ischl – imperial spa town in the Salzkammergut | Europe Explorer",
    "description": "Discover Bad Ischl in Upper Austria, from its neoclassical Trinkhalle and Imperial Villa to its celebrated saltwater spa heritage.",
    "kicker": "Imperial summers shaped by salt, water and culture",
    "lead": "Bad Ischl blends the grace of a historic spa town with its imperial past. The neoclassical Trinkhalle anchors the centre, while the nearby Imperial Villa recalls the summers spent here by Emperor Franz Joseph I.",
    "support": "Explore the historic centre, Trinkhalle and imperial landmarks on the Europe Explorer map.",
    "cta": "Explore Bad Ischl on the map",
    "storyTitle": "From brine baths to an imperial summer residence",
    "factLabel": "Did you know?",
    "fact": "The Trinkhalle was built in 1829–1831 as a brine bathing house; today it serves as a cultural venue and visitor information centre.",
    "imageAlt": "Neoclassical Trinkhalle with its white colonnade on Auböckplatz in Bad Ischl",
    "back": "Back to the Upper Austria guide",
    "story": "Bad Ischl in the Traun valley is first recorded in 1262, but salt shaped its identity. In 1823, physicians Josef Götz and Franz Wirer established the first brine baths here, turning a market town into a celebrated spa resort. The neoclassical Trinkhalle, built from 1829 to 1831 as a bathing establishment, became a landmark. From 1849 to 1914, Emperor Franz Joseph I spent his summers in Ischl. In 1853 he became engaged to Elisabeth of Bavaria here; at the Imperial Villa he later signed his manifesto “To My Peoples” on 28 July 1914. Villas, gardens and elegant streets reflect the imperial era. Composer Franz Lehár’s legacy adds to the town’s cultural life. Bad Ischl brings together salt history, spa architecture and Salzkammergut traditions."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Bad Ischl – balneario imperial del Salzkammergut | Europe Explorer",
    "description": "Descubre Bad Ischl, en Alta Austria: la Trinkhalle neoclásica, la Kaiservilla y la historia de sus célebres baños de salmuera.",
    "kicker": "Veranos imperiales entre sal, baños y cultura",
    "lead": "Bad Ischl combina la elegancia de una histórica villa termal con su pasado imperial. La Trinkhalle neoclásica ocupa el centro, mientras que la cercana Kaiservilla recuerda los veranos del emperador Francisco José I.",
    "support": "Explora el centro histórico, la Trinkhalle y los lugares imperiales en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Ischl en el mapa",
    "storyTitle": "De los baños de salmuera a la residencia imperial de verano",
    "factLabel": "¿Sabías que…?",
    "fact": "La Trinkhalle se construyó entre 1829 y 1831 como establecimiento de baños de salmuera y hoy acoge actividades culturales e información turística.",
    "imageAlt": "Trinkhalle neoclásica con fachada de columnas blancas en la plaza Auböckplatz de Bad Ischl",
    "back": "Volver a la guía de Alta Austria",
    "story": "Bad Ischl, en el valle del Traun, aparece en documentos desde 1262, pero la sal definió su identidad. En 1823, los médicos Josef Götz y Franz Wirer establecieron los primeros baños de salmuera y el pequeño mercado se convirtió en balneario. La Trinkhalle neoclásica, construida entre 1829 y 1831 como establecimiento de baños, es uno de sus símbolos. Entre 1849 y 1914, el emperador Francisco José I pasó aquí sus veranos. En 1853 se comprometió en Ischl con Isabel de Baviera y, más tarde, firmó en la Kaiservilla el manifiesto «A mis pueblos» el 28 de julio de 1914. Villas, jardines y calles elegantes conservan la huella imperial. El compositor Franz Lehár enriquece la vida cultural. Bad Ischl reúne la historia de la sal, la arquitectura termal y las tradiciones del Salzkammergut."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Bad Ischl – station thermale impériale du Salzkammergut | Europe Explorer",
    "description": "Découvrez Bad Ischl en Haute-Autriche : la Trinkhalle néoclassique, la Kaiservilla et l’histoire de cette célèbre station thermale.",
    "kicker": "L’été impérial entre sel, eaux thermales et culture",
    "lead": "Bad Ischl associe l’élégance d’une station thermale historique à son passé impérial. La Trinkhalle néoclassique marque le centre, tandis que la Kaiservilla rappelle les étés de l’empereur François-Joseph Ier.",
    "support": "Explorez le centre historique, la Trinkhalle et les lieux impériaux sur la carte Europe Explorer.",
    "cta": "Explorer Bad Ischl sur la carte",
    "storyTitle": "Des bains de saumure à la résidence d’été impériale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Construite de 1829 à 1831 comme établissement de bains de saumure, la Trinkhalle accueille aujourd’hui des événements culturels et l’office de tourisme.",
    "imageAlt": "Trinkhalle néoclassique et sa colonnade blanche sur l’Auböckplatz à Bad Ischl",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Bad Ischl, dans la vallée de la Traun, apparaît dans les archives dès 1262, mais le sel a façonné son identité. En 1823, les médecins Josef Götz et Franz Wirer y organisèrent les premiers bains de saumure. Le modeste bourg devint une station thermale réputée. La Trinkhalle néoclassique, construite de 1829 à 1831 comme établissement de bains, en est un symbole. De 1849 à 1914, l’empereur François-Joseph Ier passa ses étés à Ischl. Il s’y fiança avec Élisabeth de Bavière en 1853 et signa plus tard, à la Kaiservilla, le manifeste « À mes peuples » le 28 juillet 1914. Villas, jardins et rues élégantes gardent la mémoire de l’époque impériale. L’héritage du compositeur Franz Lehár enrichit la vie culturelle. Bad Ischl réunit histoire du sel, architecture thermale et traditions du Salzkammergut."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Bad Ischl – città termale imperiale nel Salzkammergut | Europe Explorer",
    "description": "Scopri Bad Ischl nell’Alta Austria: la Trinkhalle neoclassica, la Kaiservilla e la storia delle sue terme saline.",
    "kicker": "Estati imperiali tra sale, acque termali e cultura",
    "lead": "Bad Ischl unisce l’eleganza di una storica località termale al suo passato imperiale. La Trinkhalle neoclassica caratterizza il centro, mentre la vicina Kaiservilla ricorda le estati dell’imperatore Francesco Giuseppe I.",
    "support": "Esplora il centro storico, la Trinkhalle e i luoghi imperiali sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Ischl sulla mappa",
    "storyTitle": "Dai bagni di salamoia alla residenza estiva imperiale",
    "factLabel": "Lo sapevi?",
    "fact": "La Trinkhalle fu costruita tra il 1829 e il 1831 come stabilimento per i bagni di salamoia; oggi ospita attività culturali e l’ufficio turistico.",
    "imageAlt": "Trinkhalle neoclassica con colonnato bianco in piazza Auböckplatz a Bad Ischl",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Bad Ischl, nella valle della Traun, è documentata dal 1262, ma fu il sale a definirne l’identità. Nel 1823 i medici Josef Götz e Franz Wirer avviarono qui i primi bagni di salamoia, trasformando il piccolo borgo in una rinomata località termale. La Trinkhalle neoclassica, costruita tra il 1829 e il 1831 come stabilimento balneare, è uno dei suoi simboli. Dal 1849 al 1914 l’imperatore Francesco Giuseppe I trascorse le estati a Ischl. Nel 1853 vi si fidanzò con Elisabetta di Baviera e, anni dopo, nella Kaiservilla firmò il manifesto «Ai miei popoli» il 28 luglio 1914. Ville, giardini e vie eleganti conservano l’impronta imperiale. L’eredità del compositore Franz Lehár arricchisce la vita culturale. Bad Ischl unisce storia del sale, architettura termale e tradizioni del Salzkammergut."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Bad Ischl – keizerlijk kuuroord in het Salzkammergut | Europe Explorer",
    "description": "Ontdek Bad Ischl in Opper-Oostenrijk: de neoclassicistische Trinkhalle, de Kaiservilla en de geschiedenis van het pekelkuuroord.",
    "kicker": "Keizerlijke zomers tussen zout, kuur en cultuur",
    "lead": "Bad Ischl combineert de elegantie van een historisch kuuroord met een keizerlijk verleden. De neoclassicistische Trinkhalle vormt het hart van het centrum; de nabijgelegen Kaiservilla herinnert aan de zomers van keizer Frans Jozef I.",
    "support": "Verken het historische centrum, de Trinkhalle en keizerlijke bezienswaardigheden op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Ischl op de kaart",
    "storyTitle": "Van pekelbaden tot keizerlijke zomerresidentie",
    "factLabel": "Wist je dat?",
    "fact": "De Trinkhalle werd tussen 1829 en 1831 als pekelbadhuis gebouwd en biedt tegenwoordig ruimte aan cultuur en toeristische informatie.",
    "imageAlt": "Neoclassicistische Trinkhalle met witte zuilen aan de Auböckplatz in Bad Ischl",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Bad Ischl in het dal van de Traun wordt al in 1262 genoemd, maar zout bepaalde de latere identiteit. In 1823 richtten de artsen Josef Götz en Franz Wirer de eerste pekelbaden in. Het marktstadje groeide uit tot een beroemd kuuroord. De neoclassicistische Trinkhalle, tussen 1829 en 1831 gebouwd als badhuis, werd een herkenningspunt. Van 1849 tot 1914 bracht keizer Frans Jozef I zijn zomers in Ischl door. In 1853 verloofde hij zich hier met Elisabeth van Beieren; later ondertekende hij in de Kaiservilla op 28 juli 1914 zijn manifest ‘Aan mijn volken’. Villa’s, tuinen en elegante straten bewaren de sfeer van het keizerlijke tijdperk. Componist Franz Lehár liet ook een culturele erfenis na. Bad Ischl verbindt zoutgeschiedenis, kuurarchitectuur en tradities van het Salzkammergut."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Bad Ischl</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad Ischl',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.711186, longitude: 13.623425 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad Ischl', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = '<!doctype html><html lang="' + lang + '"><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>' +
    '<style>' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}' +
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}' +
    '</style></head><body><div class="shell">' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>' +
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Bad Ischl</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>' +
    discovery + '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
