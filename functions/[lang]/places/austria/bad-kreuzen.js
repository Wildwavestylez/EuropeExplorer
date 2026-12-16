import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-kreuzen'
const DESTINATION_ID = 'at-bad-kreuzen'
const CENTER = { lat: '48.26658', lon: '14.80741', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Bad_Kreuzen_-_Ortsansicht.JPG/1280px-Bad_Kreuzen_-_Ortsansicht.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Kreuzen_-_Ortsansicht.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Bad Kreuzen – lázeňské městečko, Burg Kreuzen a Wolfsschlucht | Europe Explorer",
    "description": "Objevte Bad Kreuzen v Horním Rakousku: středověkou Burg Kreuzen, historickou Wolfsschlucht a více než 175 let lázeňské tradice.",
    "kicker": "Lázeňské městečko v krajině Mühlviertelu",
    "lead": "Bad Kreuzen spojuje kopcovitou krajinu severně od Dunaje s historií vodoléčby. Nad obcí stojí Burg Kreuzen a pod ní se zařezává skalnatá Wolfsschlucht, kdysi dějiště vodních kúr.",
    "support": "Prozkoumejte centrum Bad Kreuzen, hrad i Wolfsschlucht na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Kreuzen na mapě",
    "storyTitle": "Od středověkého trhu k lázním v soutěsce",
    "factLabel": "Věděli jste?",
    "fact": "První vodoléčebný ústav v Bad Kreuzen byl otevřen roku 1846; Wolfsschlucht se stala centrem tehdejších procedur.",
    "imageAlt": "Letecký pohled na obec Bad Kreuzen v kopcovité krajině Horního Rakouska",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Bad Kreuzen leží v kopcovitém Mühlviertelu severně od Dunaje. Kreuzen je doloženo roku 1147, kdy Otto z Machlandu daroval zdejší farnost klášteru ve Waldhausenu; tržní právo získalo roku 1482. Přívlastek Bad připomíná lázeňskou tradici zahájenou roku 1846 vodoléčebným ústavem. Její kulisou se stala Wolfsschlucht, kde se kdysi prováděly vodní procedury. Dnes soutěskou vede naučná stezka kolem pramenů, skal a míst spojených s někdejšími lázněmi. Nad údolím stojí Burg Kreuzen, jejíž počátky se kladou kolem roku 900; první známý majitel Pilgrim von Creutzen je doložen roku 1125. Po požáru roku 1880 byla část hradu obnovena a věž slouží jako kulturní prostor. Z vyhlídky se otevírá pohled na Dunaj i Mühlviertel. Bad Kreuzen spojuje středověké dějiny, vodoléčbu a pěší objevování krajiny."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Bad Kreuzen – Kurort, Burg Kreuzen und Wolfsschlucht | Europe Explorer",
    "description": "Entdecken Sie Bad Kreuzen in Oberösterreich: die historische Burg Kreuzen, die Wolfsschlucht und eine Kurtradition seit mehr als 175 Jahren.",
    "kicker": "Ein historischer Kurort in den Hügeln des Mühlviertels",
    "lead": "Bad Kreuzen verbindet die Hügellandschaft nördlich der Donau mit einer langen Wasserheiltradition. Über dem Ort erhebt sich Burg Kreuzen, darunter zieht sich die felsige Wolfsschlucht durch das Tal.",
    "support": "Entdecken Sie den Ortskern, die Burg und die Wolfsschlucht auf der Europe-Explorer-Karte.",
    "cta": "Bad Kreuzen auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum Kurort an der Schlucht",
    "factLabel": "Schon gewusst?",
    "fact": "1846 wurde in Bad Kreuzen eine Kaltwasserheilanstalt eröffnet; die Wolfsschlucht war ein zentraler Ort der damaligen Anwendungen.",
    "imageAlt": "Luftaufnahme des Marktes Bad Kreuzen in der hügeligen Landschaft Oberösterreichs",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Bad Kreuzen liegt im Mühlviertel nördlich der Donau. Kreuzen ist 1147 belegt, als Otto von Machland die Pfarre dem Stift Waldhausen schenkte; das Marktrecht folgte 1482. „Bad“ erinnert an die Kurtradition, die 1846 mit einer Kaltwasserheilanstalt begann. Die Wolfsschlucht war ihr besonderer Schauplatz: Hier fanden Wasseranwendungen statt. Heute führt ein Natur- und Kulturlehrpfad durch die Felsenschlucht zu Quellen der Kurgeschichte. Über dem Tal erhebt sich Burg Kreuzen, die traditionell um 900 als Fliehburg entstand; Pilgrim von Creutzen ist 1125 als Besitzer belegt. Ein Brand zerstörte 1880 weite Teile, später wurde die Anlage teilweise wiederhergestellt. Der Aussichtsturm blickt zur Donau und ins Mühlviertel. Bad Kreuzen verbindet Marktgeschichte, Wasserheilkunde und Wanderlandschaft."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Bad Kreuzen – a historic spa town, Burg Kreuzen and Wolfsschlucht | Europe Explorer",
    "description": "Explore Bad Kreuzen in Upper Austria: Burg Kreuzen, the historic Wolfsschlucht gorge and more than 175 years of spa heritage.",
    "kicker": "A historic spa town in the Mühlviertel hills",
    "lead": "Bad Kreuzen pairs the rolling hills north of the Danube with a long tradition of water therapy. Burg Kreuzen rises above the town, while the rocky Wolfsschlucht cuts through the valley below.",
    "support": "Explore Bad Kreuzen’s centre, castle and Wolfsschlucht on the Europe Explorer map.",
    "cta": "Explore Bad Kreuzen on the map",
    "storyTitle": "From medieval market to a spa beside the gorge",
    "factLabel": "Did you know?",
    "fact": "Bad Kreuzen opened a cold-water treatment centre in 1846, with the Wolfsschlucht serving as a key setting for its early therapies.",
    "imageAlt": "Aerial view of Bad Kreuzen in the rolling countryside of Upper Austria",
    "back": "Back to the Upper Austria guide",
    "story": "Bad Kreuzen lies in the Mühlviertel hills north of the Danube. Kreuzen is recorded in 1147, when Otto of Machland donated its parish to Waldhausen Abbey; market rights followed in 1482. “Bad” recalls the spa tradition begun in 1846 with a cold-water treatment centre. The Wolfsschlucht was its remarkable setting, where water cures took place near the stream. Today, a nature and cultural trail follows the rocky gorge past springs and spa history. Above the valley stands Burg Kreuzen, traditionally dated to around 900; Pilgrim von Creutzen is recorded as owner in 1125. A fire damaged much of the castle in 1880, and parts were later restored. The tower looks towards the Danube and the Mühlviertel hills. Bad Kreuzen brings together medieval history, water therapy and walking country."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Bad Kreuzen – balneario histórico, Burg Kreuzen y Wolfsschlucht | Europe Explorer",
    "description": "Descubre Bad Kreuzen, en Alta Austria: el castillo Burg Kreuzen, el desfiladero Wolfsschlucht y más de 175 años de tradición termal.",
    "kicker": "Un histórico balneario entre las colinas del Mühlviertel",
    "lead": "Bad Kreuzen combina las colinas al norte del Danubio con una larga tradición de hidroterapia. Burg Kreuzen domina la localidad y, más abajo, la rocosa Wolfsschlucht abre un paso por el valle.",
    "support": "Explora el centro de Bad Kreuzen, el castillo y Wolfsschlucht en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Kreuzen en el mapa",
    "storyTitle": "Del mercado medieval al balneario junto al desfiladero",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1846 abrió en Bad Kreuzen un centro de hidroterapia de agua fría; Wolfsschlucht fue uno de los escenarios principales de aquellos tratamientos.",
    "imageAlt": "Vista aérea de Bad Kreuzen en el paisaje ondulado de Alta Austria",
    "back": "Volver a la guía de Alta Austria",
    "story": "Bad Kreuzen se encuentra en el Mühlviertel, al norte del Danubio. Kreuzen aparece documentado en 1147, cuando Otto de Machland donó la parroquia a la abadía de Waldhausen; el derecho de mercado llegó en 1482. «Bad» recuerda la tradición termal iniciada en 1846 con un centro de hidroterapia de agua fría. La Wolfsschlucht fue su escenario, donde se aplicaban tratamientos junto al arroyo. Hoy un sendero natural y cultural recorre el desfiladero entre manantiales y rocas. Sobre el valle se alza Burg Kreuzen, que según la tradición data de hacia 900; Pilgrim von Creutzen figura como propietario en 1125. Un incendio dañó gran parte en 1880; después fue parcialmente restaurado. La torre ofrece vistas al Danubio y al Mühlviertel. Bad Kreuzen une historia medieval, cultura del agua y senderismo."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Bad Kreuzen – station thermale, château de Kreuzen et Wolfsschlucht | Europe Explorer",
    "description": "Découvrez Bad Kreuzen en Haute-Autriche : le château de Kreuzen, la gorge Wolfsschlucht et plus de 175 ans de tradition thermale.",
    "kicker": "Une petite ville thermale dans les collines du Mühlviertel",
    "lead": "Bad Kreuzen associe les collines au nord du Danube à une longue tradition de soins par l’eau. Le château de Kreuzen domine le village et la gorge rocheuse de la Wolfsschlucht entaille la vallée en contrebas.",
    "support": "Explorez le centre, le château et la Wolfsschlucht sur la carte Europe Explorer.",
    "cta": "Explorer Bad Kreuzen sur la carte",
    "storyTitle": "Du marché médiéval à la station thermale de la gorge",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un établissement de soins par l’eau froide ouvrit à Bad Kreuzen en 1846 ; la Wolfsschlucht fut l’un des lieux essentiels de ces premières cures.",
    "imageAlt": "Vue aérienne de Bad Kreuzen dans les collines verdoyantes de Haute-Autriche",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Bad Kreuzen se trouve dans le Mühlviertel, au nord du Danube. Kreuzen est mentionné en 1147, quand Otto de Machland donna la paroisse à l’abbaye de Waldhausen ; le marché date de 1482. « Bad » rappelle la station de soins par l’eau froide ouverte en 1846. La Wolfsschlucht en était le cadre : on y pratiquait des traitements au bord du ruisseau. Aujourd’hui, un sentier traverse la gorge rocheuse, entre sources et traces de l’ancien établissement thermal. Au-dessus se dresse le château de Kreuzen, dont les origines sont situées vers 900 ; Pilgrim von Creutzen est cité en 1125. Un incendie ravagea une grande partie du château en 1880, avant sa restauration partielle. La tour offre une vue sur le Danube et le Mühlviertel. Bad Kreuzen associe histoire médiévale, soins par l’eau et randonnée."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Bad Kreuzen – località termale, Burg Kreuzen e Wolfsschlucht | Europe Explorer",
    "description": "Scopri Bad Kreuzen in Alta Austria: il castello Burg Kreuzen, la gola Wolfsschlucht e oltre 175 anni di tradizione termale.",
    "kicker": "Una località termale storica tra le colline del Mühlviertel",
    "lead": "Bad Kreuzen unisce le colline a nord del Danubio a una lunga tradizione di cure con l’acqua. Burg Kreuzen domina il paese, mentre la gola rocciosa della Wolfsschlucht incide la valle sottostante.",
    "support": "Esplora il centro di Bad Kreuzen, il castello e la Wolfsschlucht sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Kreuzen sulla mappa",
    "storyTitle": "Dal mercato medievale alle cure nella gola",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1846 aprì a Bad Kreuzen un centro di cure con acqua fredda; la Wolfsschlucht fu uno dei luoghi principali dei primi trattamenti.",
    "imageAlt": "Veduta aerea di Bad Kreuzen tra le colline verdi dell’Alta Austria",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Bad Kreuzen si trova nel Mühlviertel, a nord del Danubio. Kreuzen è attestata nel 1147, quando Otto di Machland donò la parrocchia all’abbazia di Waldhausen; i diritti di mercato arrivarono nel 1482. «Bad» richiama la tradizione termale iniziata nel 1846 con un centro di cure a base di acqua fredda. La Wolfsschlucht ne era lo scenario: qui si praticavano trattamenti lungo il torrente. Oggi un sentiero attraversa la gola rocciosa tra sorgenti e memorie dell’antico centro termale. Sopra la valle sorge Burg Kreuzen, le cui origini risalgono secondo la tradizione al 900; Pilgrim von Creutzen è citato nel 1125. Un incendio danneggiò gran parte del castello nel 1880, poi restaurato in parte. La torre guarda al Danubio e al Mühlviertel. Bad Kreuzen unisce storia, terme e sentieri."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Bad Kreuzen – kuuroord, Burg Kreuzen en de Wolfsschlucht | Europe Explorer",
    "description": "Ontdek Bad Kreuzen in Opper-Oostenrijk: Burg Kreuzen, de historische kloof Wolfsschlucht en ruim 175 jaar kuurgeschiedenis.",
    "kicker": "Een historisch kuuroord in de heuvels van het Mühlviertel",
    "lead": "Bad Kreuzen verbindt het heuvelland ten noorden van de Donau met een lange traditie van watertherapie. Burg Kreuzen torent boven het dorp uit en de rotsachtige Wolfsschlucht snijdt door het dal.",
    "support": "Ontdek het centrum, het kasteel en de Wolfsschlucht op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Kreuzen op de kaart",
    "storyTitle": "Van middeleeuwse markt tot kuuroord bij de kloof",
    "factLabel": "Wist je dat?",
    "fact": "In 1846 opende Bad Kreuzen een inrichting voor koudwatertherapie; de Wolfsschlucht was een belangrijke plek voor de eerste behandelingen.",
    "imageAlt": "Luchtfoto van Bad Kreuzen in het glooiende landschap van Opper-Oostenrijk",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Bad Kreuzen ligt in het Mühlviertel, ten noorden van de Donau. Kreuzen wordt in 1147 vermeld, toen Otto von Machland de parochie aan Waldhausen schonk; marktrechten volgden in 1482. ‘Bad’ verwijst naar de kuurtraditie die in 1846 begon met een inrichting voor koudwatertherapie. De Wolfsschlucht was het decor: hier vonden vroeger waterbehandelingen bij de beek plaats. Tegenwoordig loopt een natuur- en cultuurpad door de rotskloof langs bronnen en oude kuurplaatsen. Boven het dal ligt Burg Kreuzen, die volgens de overlevering rond 900 als vluchtburcht ontstond; Pilgrim von Creutzen wordt in 1125 genoemd. Een brand beschadigde het kasteel in 1880; later volgde gedeeltelijk herstel. De toren kijkt uit over Donau en Mühlviertel. Bad Kreuzen verbindt geschiedenis, watertherapie en wandelen."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Bad Kreuzen</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Bad Kreuzen',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.26658, longitude: 14.80741 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Bad Kreuzen', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Kreuzen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
