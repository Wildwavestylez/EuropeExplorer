import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// Map focus: parish church of St George and the historic market centre.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/frankenmarkt'
const DESTINATION_ID = 'at-frankenmarkt'
const CENTER = { lat: '47.985340', lon: '13.422530', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Frankenmarkt_-_Kirche_%28b%29.JPG/960px-Frankenmarkt_-_Kirche_%28b%29.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Frankenmarkt_-_Kirche_(b).JPG",
  "author": "C. Stadler / Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 744
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Frankenmarkt – gotický kostel sv. Mikuláše a franské dědictví | Europe Explorer",
    "description": "Objevte Frankenmarkt v Horním Rakousku: pozdně gotický kostel sv. Mikuláše, fresky z 16. století a muzeum Frankomarchia na zámku Stauff.",
    "kicker": "Historické tržní městečko v údolí Vöckly",
    "lead": "Frankenmarkt spojuje raně středověké franské kořeny, tržní tradici od roku 1236 a výraznou dominantu kostela sv. Mikuláše s barokní věží a vzácnými freskami.",
    "support": "Prozkoumejte historický střed, kostel sv. Mikuláše, Schloss Stauff i údolí Vöckly na mapě Europe Exploreru.",
    "cta": "Prozkoumat Frankenmarkt na mapě",
    "storyTitle": "Franská mark, středověký trh a fresky ukryté v kostele",
    "factLabel": "Věděli jste?",
    "fact": "Frankenmarkt získal tržní právo roku 1236 od císaře Fridricha II.",
    "imageAlt": "Pozdně gotický farní kostel sv. Mikuláše ve Frankenmarktu s barokní cibulovou věží",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Frankenmarkt leží v údolí Vöckly mezi Kobernaußerwaldem a krajinou Attergau. Jeho jméno připomíná raně středověké osídlení Franky a „Frankenmark“, území s dlouhou sídelní strukturou podél cesty. Roku 1236 udělil císař Fridrich II. místu tržní právo. Nad centrem stojí farní kostel sv. Mikuláše, pozdně gotická stavba spojená s farářem Erasmus Kunigwiserem, který zde působil od roku 1513. Po požáru roku 1759 získal kostel barokní podobu a věž s cibulovou střechou byla obnovena od roku 1767. Při opravách roku 1959 se odkryl cyklus fresek z doby kolem 1530. Jejich náměty zahrnují Desatero, Mariinu slávu, svátosti a Poslední soud. Nedaleko zve Schloss Stauff s muzeem Frankomarchia o franském osídlení regionu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Frankenmarkt – spätgotische Nikolauskirche und fränkisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Frankenmarkt in Oberösterreich mit der spätgotischen Nikolauskirche, Fresken aus dem 16. Jahrhundert und dem Museum Frankomarchia.",
    "kicker": "Historischer Marktort im Vöcklatal",
    "lead": "Frankenmarkt vereint frühmittelalterliche fränkische Wurzeln, Marktrecht seit 1236 und die Nikolauskirche mit barockem Turm und bedeutenden Fresken.",
    "support": "Entdecken Sie Ortskern, Nikolauskirche, Schloss Stauff und das Vöcklatal auf der Europe-Explorer-Karte.",
    "cta": "Frankenmarkt auf der Karte entdecken",
    "storyTitle": "Frankenmark, mittelalterlicher Markt und wiederentdeckte Fresken",
    "factLabel": "Schon gewusst?",
    "fact": "Frankenmarkt erhielt 1236 von Kaiser Friedrich II. das Marktrecht.",
    "imageAlt": "Spätgotische Pfarrkirche St. Nikolaus in Frankenmarkt mit barocker Zwiebelhaube",
    "back": "Zurück zum Oberösterreich-Guide",
    "story": "Frankenmarkt liegt im Vöcklatal zwischen Kobernaußerwald und Attergau. Der Name erinnert an die frühmittelalterliche fränkische Besiedlung und die „Frankenmark“ – ein Gebiet, dessen lang gestreckte Straßensiedlung bis heute den Ortscharakter prägt. 1236 verlieh Kaiser Friedrich II. dem Markt das Marktrecht. Über dem Zentrum erhebt sich die Pfarrkirche St. Nikolaus, ein spätgotischer Bau aus den frühen Jahren des Pfarrers Erasmus Kunigwiser, der 1513 hierher kam. Nach einem Brand 1759 erhielt die Kirche ihre barocke Gestalt; der Turm wurde ab 1767 mit seiner Zwiebelhaube wiederaufgebaut. Bei der Renovierung 1959 kam ein Freskenzyklus um 1530 zum Vorschein. Die Wandbilder zeigen die Zehn Gebote, Marienglorie, Sakramente und das Jüngste Gericht. Schloss Stauff beherbergt das Museum Frankomarchia."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Frankenmarkt – Gothic St Nicholas Church and Frankish heritage | Europe Explorer",
    "description": "Discover Frankenmarkt in Upper Austria: its late-Gothic St Nicholas Church, 16th-century frescoes and Frankomarchia museum at Schloss Stauff.",
    "kicker": "Historic market town in the Vöckla Valley",
    "lead": "Frankenmarkt blends early medieval Frankish roots, market rights dating to 1236 and the landmark St Nicholas Church with its Baroque tower and rare frescoes.",
    "support": "Explore the historic centre, St Nicholas Church, Schloss Stauff and the Vöckla Valley on the Europe Explorer map.",
    "cta": "Explore Frankenmarkt on the map",
    "storyTitle": "Frankish settlement, medieval market and rediscovered frescoes",
    "factLabel": "Did you know?",
    "fact": "Frankenmarkt received market rights from Emperor Frederick II in 1236.",
    "imageAlt": "Late-Gothic parish church of St Nicholas in Frankenmarkt with its Baroque onion dome",
    "back": "Back to the Upper Austria guide",
    "story": "Frankenmarkt lies in the Vöckla Valley between the Kobernaußerwald and the Attergau. Its name recalls early medieval Frankish settlement and the “Frankish march”, whose elongated street-village form still shapes the town. In 1236 Emperor Frederick II granted market rights. The parish church of St Nicholas rises above the centre: a late-Gothic building linked to priest Erasmus Kunigwiser, appointed here in 1513. A fire in 1759 transformed the church, and its tower was rebuilt from 1767 with a Baroque onion dome. During restoration in 1959, a remarkable cycle of wall paintings dating to around 1530 was uncovered in the presbytery. Its scenes include the Ten Commandments, Marian glory, the sacraments and the Last Judgement. Nearby Schloss Stauff houses the Frankomarchia museum."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Frankenmarkt – iglesia gótica de san Nicolás y legado franco | Europe Explorer",
    "description": "Descubre Frankenmarkt en Alta Austria: la iglesia gótica tardía de san Nicolás, frescos del siglo XVI y el museo Frankomarchia en Schloss Stauff.",
    "kicker": "Histórica localidad de mercado en el valle del Vöckla",
    "lead": "Frankenmarkt reúne raíces francas medievales, derechos de mercado desde 1236 y la iglesia de san Nicolás, con torre barroca y frescos singulares.",
    "support": "Explora el centro histórico, la iglesia de san Nicolás, Schloss Stauff y el valle del Vöckla en el mapa de Europe Explorer.",
    "cta": "Explorar Frankenmarkt en el mapa",
    "storyTitle": "La marca franca, el mercado medieval y los frescos recuperados",
    "factLabel": "¿Sabías que…?",
    "fact": "Frankenmarkt recibió derechos de mercado del emperador Federico II en 1236.",
    "imageAlt": "Iglesia parroquial gótica tardía de san Nicolás en Frankenmarkt con cúpula barroca",
    "back": "Volver a la guía de Alta Austria",
    "story": "Frankenmarkt se encuentra en el valle del Vöckla, entre el Kobernaußerwald y el Attergau. Su nombre recuerda el asentamiento franco medieval y la «Frankenmark», cuya forma alargada junto al camino todavía define el lugar. En 1236, el emperador Federico II concedió derechos de mercado. En el centro destaca la iglesia de san Nicolás, una construcción gótica tardía vinculada al sacerdote Erasmus Kunigwiser, nombrado en 1513. Tras el incendio de 1759, el templo adquirió su aspecto barroco y la torre se reconstruyó desde 1767 con su cúpula bulbosa. Durante la restauración de 1959 salió a la luz un ciclo de frescos de alrededor de 1530. Sus escenas representan los Diez Mandamientos, la gloria de María, los sacramentos y el Juicio Final. El castillo Stauff alberga el museo Frankomarchia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Frankenmarkt – église gothique Saint-Nicolas et héritage franc | Europe Explorer",
    "description": "Découvrez Frankenmarkt en Haute-Autriche : l’église gothique Saint-Nicolas, ses fresques du XVIe siècle et le musée Frankomarchia au château Stauff.",
    "kicker": "Bourg historique dans la vallée de la Vöckla",
    "lead": "Frankenmarkt associe ses racines franques médiévales, le droit de marché accordé en 1236 et l’église Saint-Nicolas, dominée par une tour baroque et des fresques remarquables.",
    "support": "Explorez le centre historique, l’église Saint-Nicolas, le château Stauff et la vallée de la Vöckla sur la carte Europe Explorer.",
    "cta": "Explorer Frankenmarkt sur la carte",
    "storyTitle": "La marche franque, le marché médiéval et les fresques retrouvées",
    "factLabel": "Le saviez-vous ?",
    "fact": "Frankenmarkt reçut ses droits de marché de l’empereur Frédéric II en 1236.",
    "imageAlt": "Église paroissiale gothique Saint-Nicolas à Frankenmarkt et son clocher baroque",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Frankenmarkt se trouve dans la vallée de la Vöckla, entre le Kobernaußerwald et l’Attergau. Son nom évoque le peuplement franc du haut Moyen Âge et la « Frankenmark », territoire dont le village-rue étiré conserve encore la forme. En 1236, l’empereur Frédéric II accorda au bourg ses droits de marché. Au-dessus du centre se dresse l’église Saint-Nicolas, édifice gothique tardif lié au curé Erasmus Kunigwiser, nommé en 1513. Après l’incendie de 1759, l’église fut remaniée dans le goût baroque et sa tour reconstruite à partir de 1767 avec son bulbe caractéristique. La restauration de 1959 révéla un cycle de fresques vers 1530 dans le chœur. Elles illustrent les Dix Commandements, la gloire de Marie, les sacrements et le Jugement dernier. Le château Stauff accueille le musée Frankomarchia."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Frankenmarkt – chiesa gotica di San Nicola e memoria franca | Europe Explorer",
    "description": "Scopri Frankenmarkt in Alta Austria: la chiesa tardogotica di San Nicola, gli affreschi del XVI secolo e il museo Frankomarchia a Schloss Stauff.",
    "kicker": "Storico borgo di mercato nella valle della Vöckla",
    "lead": "Frankenmarkt conserva radici franche medievali, il diritto di mercato del 1236 e la chiesa di San Nicola, con torre barocca e affreschi di grande interesse.",
    "support": "Esplora il centro storico, la chiesa di San Nicola, Schloss Stauff e la valle della Vöckla sulla mappa Europe Explorer.",
    "cta": "Esplora Frankenmarkt sulla mappa",
    "storyTitle": "La marca franca, il mercato medievale e gli affreschi riscoperti",
    "factLabel": "Lo sapevi?",
    "fact": "Frankenmarkt ottenne i diritti di mercato dall’imperatore Federico II nel 1236.",
    "imageAlt": "Chiesa parrocchiale tardogotica di San Nicola a Frankenmarkt con cupola barocca",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Frankenmarkt si trova nella valle della Vöckla, tra il Kobernaußerwald e l’Attergau. Il nome ricorda l’insediamento franco medievale e la «Frankenmark», la cui forma di villaggio allungato lungo la strada caratterizza ancora il centro. Nel 1236 l’imperatore Federico II concesse i diritti di mercato. Nel paese domina la chiesa di San Nicola, edificio tardogotico legato al parroco Erasmus Kunigwiser, nominato nel 1513. Dopo l’incendio del 1759 la chiesa assunse l’aspetto barocco e la torre fu ricostruita dal 1767 con la cupola a cipolla. Durante il restauro del 1959 venne scoperto nel presbiterio un ciclo di affreschi databile intorno al 1530. Le scene raffigurano i Dieci Comandamenti, la gloria di Maria, i sacramenti e il Giudizio universale. Schloss Stauff ospita il museo Frankomarchia."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Frankenmarkt – gotische Nicolaaskerk en Frankisch erfgoed | Europe Explorer",
    "description": "Ontdek Frankenmarkt in Opper-Oostenrijk: de laatgotische Nicolaaskerk, fresco’s uit de 16e eeuw en museum Frankomarchia in Schloss Stauff.",
    "kicker": "Historisch marktstadje in het Vöcklatal",
    "lead": "Frankenmarkt verbindt vroegmiddeleeuwse Frankische wortels, marktrechten uit 1236 en de Nicolaaskerk met barokke toren en bijzondere fresco’s.",
    "support": "Verken het historische centrum, de Nicolaaskerk, Schloss Stauff en het Vöcklatal op de kaart van Europe Explorer.",
    "cta": "Frankenmarkt op de kaart ontdekken",
    "storyTitle": "Frankische mark, middeleeuwse markt en herontdekte fresco’s",
    "factLabel": "Wist je dat?",
    "fact": "Frankenmarkt kreeg in 1236 marktrechten van keizer Frederik II.",
    "imageAlt": "Laatgotische parochiekerk Sint-Nicolaas in Frankenmarkt met barokke uienspits",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Frankenmarkt ligt in het Vöcklatal, tussen het Kobernaußerwald en het Attergau. De naam verwijst naar de Frankische vestiging in de vroege middeleeuwen en de „Frankenmark”, waarvan de langgerekte straatdorpstructuur nog steeds het plaatsbeeld bepaalt. In 1236 verleende keizer Frederik II marktrechten. Boven het centrum staat de parochiekerk van Sint-Nicolaas, een laatgotisch gebouw verbonden met priester Erasmus Kunigwiser, die in 1513 werd benoemd. Na een brand in 1759 kreeg de kerk haar barokke uitstraling; vanaf 1767 werd de toren met uienspits herbouwd. Bij de restauratie van 1959 kwam een fresco-cyclus uit circa 1530 tevoorschijn. De voorstellingen tonen de Tien Geboden, Maria’s glorie, sacramenten en het Laatste Oordeel. Schloss Stauff herbergt het museum Frankomarchia."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Frankenmarkt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Frankenmarkt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.985340, longitude: 13.422530 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Frankenmarkt', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Frankenmarkt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
