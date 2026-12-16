import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-goisern-am-hallstaettersee'
const DESTINATION_ID = 'at-bad-goisern-am-hallstaettersee'
const CENTER = { lat: '47.64186', lon: '13.61698', zoom: '15.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Bad_Goisern_-_Ortsansicht_%28a%29.JPG/960px-Bad_Goisern_-_Ortsansicht_%28a%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Goisern_-_Ortsansicht_(a).JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 540
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Bad Goisern am Hallstättersee – lázeňská tradice a řemeslo v Salzkammergutu | Europe Explorer",
    "description": "Poznejte Bad Goisern am Hallstättersee: historii solanky, jódosirné lázně, horské boty Goiserer a krajinu pod Dachsteinem.",
    "kicker": "Solná historie, lázeňské prameny a řemeslo pod Dachsteinem",
    "lead": "Bad Goisern spojuje příběh solanky a léčivého pramene s tradicí horského řemesla. V údolí Traun mezi Hallstätter See a Dachsteinem vzniklo místo, které proslavily lázně i boty Goiserer.",
    "support": "Prozkoumejte historické jádro obce, okolní údolí a další místa Salzkammergutu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Goisern na mapě",
    "storyTitle": "Od solanky k lázním a horským botám",
    "factLabel": "Věděli jste?",
    "fact": "Jódosirný pramen byl objeven náhodou při vrtání v roce 1874 a pomohl založit lázeňskou tradici obce.",
    "imageAlt": "Letecký pohled na Bad Goisern v údolí Traun pod horskými svahy Salzkammergutu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Bad Goisern leží v údolí řeky Traun mezi Hallstätter See a svahy Dachsteinu. První písemná zmínka pochází z doby kolem roku 1325, kdy se sídlo nazývalo Gebisharn. Jeho vývoj po staletí určovala sůl: kolem roku 1290 se v okolí našla solanka a roku 1595 začala stavba potrubí, které ji přes Goisern vedlo do solivaru v Ebensee. Při vrtání byla roku 1874 náhodně objevena jódosirná léčivá voda. Obec se proměnila v lázeňské místo, roku 1931 získala status léčebných a klimatických lázní, roku 1952 byla povýšena na tržní obec a od roku 1955 nese přídomek Bad. Místní řemeslnou tradici připomínají Goiserer – odolné horské boty šité na míru, které proslavily obec daleko za hranicemi Salzkammergutu. Dnešní obec tvoří historické jádro a dalších třicet částí rozptýlených v údolích a na horských svazích."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Bad Goisern am Hallstättersee – Sole, Kurtradition und Handwerk | Europe Explorer",
    "description": "Entdecken Sie Bad Goisern am Hallstättersee: Salzgeschichte, Jod-Schwefel-Quelle, Goiserer Bergschuhe und die Landschaft am Dachstein.",
    "kicker": "Salzgeschichte, Heilquelle und Handwerk am Dachstein",
    "lead": "Bad Goisern verbindet die Geschichte der Sole mit einer traditionsreichen Kurkultur und dem Handwerk der Goiserer Bergschuhe. Im Trauntal zwischen Hallstätter See und Dachstein liegt ein Ort mit eigenständigem Charakter.",
    "support": "Entdecken Sie den historischen Ortskern, die umliegenden Täler und weitere Ziele im Salzkammergut auf der Europe-Explorer-Karte.",
    "cta": "Bad Goisern auf der Karte entdecken",
    "storyTitle": "Von der Sole zum Kurort und zum Goiserer Schuh",
    "factLabel": "Schon gewusst?",
    "fact": "Die Jod-Schwefel-Quelle wurde 1874 bei Bohrungen zufällig entdeckt und prägte die Kurgeschichte des Ortes.",
    "imageAlt": "Luftaufnahme von Bad Goisern im Trauntal unter den Bergen des Salzkammerguts",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Bad Goisern liegt im Trauntal zwischen Hallstätter See und Dachstein. Erstmals erwähnt wurde der Ort um 1325 als Gebisharn. Salz prägte seine Entwicklung: Um 1290 fand man Sole, 1595 begann der Bau einer Leitung über Goisern zur Sudpfanne in Ebensee. Bei Bohrungen wurde 1874 zufällig eine Jod-Schwefel-Quelle entdeckt. Sie gab dem Ort eine neue Richtung: 1931 wurde Goisern zum Heilbad und Luftkurort erklärt, 1952 zum Markt erhoben und seit 1955 trägt der Name den Zusatz Bad. Bekannt ist Goisern auch für sein Handwerk: Die robusten, maßgefertigten Bergschuhe „Goiserer“ wurden weit über das Salzkammergut hinaus berühmt. Die Marktgemeinde umfasst neben dem Ortskern rund dreißig weitere Ortsteile, die sich über Täler und Berghänge verteilen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Bad Goisern am Hallstättersee – salt, spa heritage and craft | Europe Explorer",
    "description": "Discover Bad Goisern at Lake Hallstatt: its salt history, iodine-sulphur spring, traditional Goiserer boots and Dachstein setting.",
    "kicker": "Salt heritage, healing waters and mountain craft",
    "lead": "Bad Goisern brings together a history shaped by brine, a long spa tradition and the craft of its famous Goiserer mountain boots. It lies in the Traun valley between Lake Hallstatt and the Dachstein.",
    "support": "Explore the historic centre, surrounding valleys and other Salzkammergut destinations on the Europe Explorer map.",
    "cta": "Explore Bad Goisern on the map",
    "storyTitle": "From brine springs to spa town and mountain boots",
    "factLabel": "Did you know?",
    "fact": "The iodine-sulphur spring was discovered by chance during drilling in 1874 and helped shape the town’s spa identity.",
    "imageAlt": "Aerial view of Bad Goisern in the Traun valley beneath the Salzkammergut mountains",
    "back": "Back to the Upper Austria guide",
    "story": "Bad Goisern lies in the Traun valley between Lake Hallstatt and the Dachstein. It was first recorded around 1325 as Gebisharn. Salt shaped its history: brine was found here around 1290, and in 1595 a pipeline began carrying it through Goisern to the works at Ebensee. Drilling unexpectedly uncovered an iodine-sulphur spring in 1874. The discovery helped establish the village as a spa; it became a health resort in 1931, a market town in 1952 and adopted the prefix Bad in 1955. Goisern is also known for its craft heritage. Its durable, made-to-order mountain boots, the Goiserer, became famous far beyond the Salzkammergut. Today the municipality includes the historic centre and around thirty districts spread through green valleys and across the mountain slopes."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Bad Goisern am Hallstättersee – sal, balnearios y artesanía | Europe Explorer",
    "description": "Descubre Bad Goisern: su historia de la salmuera, el manantial de yodo y azufre, los zapatos Goiserer y el paisaje del Dachstein.",
    "kicker": "Historia de la sal, aguas termales y oficio montañés",
    "lead": "Bad Goisern reúne una historia ligada a la salmuera, una tradición termal y el oficio de fabricar las célebres botas de montaña Goiserer. Se encuentra en el valle del Traun, entre el lago Hallstätter See y el Dachstein.",
    "support": "Explora el casco histórico, los valles cercanos y otros lugares del Salzkammergut en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Goisern en el mapa",
    "storyTitle": "De la salmuera al balneario y al calzado de montaña",
    "factLabel": "¿Sabías que…?",
    "fact": "El manantial de yodo y azufre se descubrió por casualidad durante unas perforaciones en 1874.",
    "imageAlt": "Vista aérea de Bad Goisern en el valle del Traun, bajo las montañas del Salzkammergut",
    "back": "Volver a la guía de Alta Austria",
    "story": "Bad Goisern se encuentra en el valle del Traun, entre el Hallstätter See y el Dachstein. La localidad aparece en documentos hacia 1325 como Gebisharn. La sal marcó su historia: hacia 1290 se descubrió salmuera y en 1595 comenzó una conducción que la llevaba por Goisern hasta las instalaciones de Ebensee. En 1874, unas perforaciones revelaron por casualidad un manantial de yodo y azufre. El hallazgo impulsó su transformación en balneario: obtuvo ese reconocimiento en 1931, la categoría de mercado en 1952 y el prefijo Bad en 1955. Goisern conserva una tradición artesanal singular. Sus resistentes zapatos de montaña hechos por encargo, los Goiserer, alcanzaron fama más allá del Salzkammergut. El municipio reúne el núcleo histórico y otros treinta barrios repartidos por valles y laderas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Bad Goisern am Hallstättersee – sel, thermalisme et artisanat | Europe Explorer",
    "description": "Découvrez Bad Goisern : histoire de la saumure, source iodée et sulfureuse, chaussures Goiserer et paysages du Dachstein.",
    "kicker": "Histoire du sel, eaux thermales et savoir-faire montagnard",
    "lead": "Bad Goisern associe une histoire liée à la saumure, une tradition thermale et le savoir-faire des célèbres chaussures de montagne Goiserer. Le village se trouve dans la vallée de la Traun, entre le Hallstätter See et le Dachstein.",
    "support": "Explorez le centre historique, les vallées voisines et les autres destinations du Salzkammergut sur la carte Europe Explorer.",
    "cta": "Explorer Bad Goisern sur la carte",
    "storyTitle": "De la saumure aux thermes et aux chaussures de montagne",
    "factLabel": "Le saviez-vous ?",
    "fact": "La source iodée et sulfureuse fut découverte par hasard lors d’un forage en 1874.",
    "imageAlt": "Vue aérienne de Bad Goisern dans la vallée de la Traun, au pied des montagnes du Salzkammergut",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Bad Goisern se trouve dans la vallée de la Traun, entre le Hallstätter See et le Dachstein. La localité est mentionnée vers 1325 sous le nom de Gebisharn. Le sel a façonné son histoire : de la saumure fut découverte vers 1290 et, en 1595, une conduite commença à l’acheminer par Goisern jusqu’aux salines d’Ebensee. En 1874, un forage révéla par hasard une source iodée et sulfureuse. Le village devint une station thermale, reconnue en 1931 ; il obtint le statut de bourg en 1952 et prit le préfixe Bad en 1955. Goisern est réputé pour ses chaussures de montagne robustes, fabriquées sur commande et appelées Goiserer. Elles sont connues bien au-delà du Salzkammergut. La commune rassemble le centre historique et une trentaine d’autres quartiers répartis dans les vallées et sur les versants."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Bad Goisern am Hallstättersee – sale, terme e artigianato | Europe Explorer",
    "description": "Scopri Bad Goisern: la storia della salamoia, la sorgente iodio-solforosa, gli scarponi Goiserer e il paesaggio del Dachstein.",
    "kicker": "Storia del sale, acque termali e artigianato alpino",
    "lead": "Bad Goisern unisce una storia legata alla salamoia, una tradizione termale e l’artigianato dei celebri scarponi da montagna Goiserer. Sorge nella valle della Traun, tra il lago Hallstätter See e il Dachstein.",
    "support": "Esplora il centro storico, le valli circostanti e le altre località del Salzkammergut sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Goisern sulla mappa",
    "storyTitle": "Dalla salamoia alle terme e agli scarponi di montagna",
    "factLabel": "Lo sapevi?",
    "fact": "La sorgente iodio-solforosa fu scoperta per caso durante alcune trivellazioni nel 1874.",
    "imageAlt": "Veduta aerea di Bad Goisern nella valle della Traun, ai piedi delle montagne del Salzkammergut",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Bad Goisern sorge nella valle della Traun, tra il lago Hallstätter See e il Dachstein. La località è documentata intorno al 1325 come Gebisharn. Il sale ne segnò la storia: verso il 1290 furono scoperte sorgenti saline e nel 1595 iniziò la costruzione di una condotta verso Ebensee attraverso Goisern. Nel 1874, durante alcune trivellazioni, fu scoperta per caso una sorgente iodio-solforosa. Il paese divenne così una località termale, riconosciuta nel 1931; nel 1952 ottenne lo status di mercato e dal 1955 porta il prefisso Bad. Goisern è noto anche per i suoi robusti scarponi artigianali su misura, i Goiserer, diventati famosi ben oltre il Salzkammergut. Il comune comprende il centro storico e una trentina di altre frazioni tra valli e pendii."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Bad Goisern am Hallstättersee – zout, kuurtraditie en vakmanschap | Europe Explorer",
    "description": "Ontdek Bad Goisern: de geschiedenis van pekel, de jodium-zwavelbron, traditionele Goiserer-bergschoenen en het Dachsteinlandschap.",
    "kicker": "Zoutgeschiedenis, heilzame bronnen en bergambacht",
    "lead": "Bad Goisern verbindt een geschiedenis van pekelwinning met een kuurtraditie en het ambacht van de beroemde Goiserer-bergschoenen. Het ligt in het Traundal tussen de Hallstätter See en het Dachsteinmassief.",
    "support": "Verken de historische dorpskern, omliggende dalen en andere bestemmingen in het Salzkammergut op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Goisern op de kaart",
    "storyTitle": "Van pekelbron tot kuuroord en bergschoen",
    "factLabel": "Wist je dat?",
    "fact": "De jodium-zwavelbron werd in 1874 bij boringen bij toeval ontdekt en gaf het dorp zijn kuurtraditie.",
    "imageAlt": "Luchtfoto van Bad Goisern in het Traundal onder de bergen van het Salzkammergut",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Bad Goisern ligt in het Traundal, tussen de Hallstätter See en het Dachsteinmassief. De plaats wordt rond 1325 vermeld als Gebisharn. Zout bepaalde de geschiedenis: rond 1290 werd pekel gevonden en in 1595 begon de aanleg van een leiding via Goisern naar de zoutziederij in Ebensee. Bij boringen werd in 1874 onverwacht een jodium-zwavelbron ontdekt. Daardoor groeide het dorp uit tot kuuroord: die status kreeg het in 1931, in 1952 werd het een marktgemeente en sinds 1955 draagt de naam het voorvoegsel Bad. Ook het ambacht is kenmerkend. De stevige, op bestelling gemaakte bergschoenen, de Goiserer, werden beroemd tot ver buiten het Salzkammergut. De gemeente omvat naast de historische dorpskern nog ongeveer dertig kernen, verspreid over dalen en berghellingen."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Bad Goisern am Hallstättersee</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad Goisern am Hallstättersee',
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
        { '@type': 'ListItem', position: 3, name: 'Bad Goisern am Hallstättersee', item: canonical }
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
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Bad Goisern am Hallstättersee</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>' +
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
