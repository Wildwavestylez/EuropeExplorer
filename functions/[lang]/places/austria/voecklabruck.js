import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/voecklabruck'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-voecklabruck'
const CENTER = { lat: '48.00861', lon: '13.65583', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/V%C3%B6cklabruck_Stadtplatz_mit_Oberen-Stadtturm.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:V%C3%B6cklabruck_Stadtplatz_mit_Oberen-Stadtturm.jpg",
  "author": "El bes",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
  "width": 1200,
  "height": 900
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Vöcklabruck – město dvou věží a brána do Solné komory | Europe Explorer",
    "description": "Objevte Vöcklabruck: historické náměstí mezi dvěma městskými věžemi, středověké fresky a příběh mostu přes řeku Vöcklu.",
    "kicker": "Dvě historické věže střeží cestu do Solné komory",
    "lead": "Vöcklabruck se rozvíjel u důležitého přechodu přes řeku Vöcklu. Jeho historické náměstí dodnes vymezují dvě městské věže, jejichž heraldická výzdoba a vzácné fresky připomínají dobu císaře Maxmiliána I.",
    "support": "Prozkoumejte historické centrum, městské věže a další místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Vöcklabruck na mapě",
    "storyTitle": "Město, jehož jméno vzniklo u mostu přes Vöcklu",
    "factLabel": "Věděli jste?",
    "fact": "Listina z roku 1143 už označuje Vöcklabruck za město a zmiňuje zdejší špitál i kostel sv. Jiljí.",
    "imageAlt": "Historické náměstí Stadtplatz ve Vöcklabrucku s Horní městskou věží",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Vöcklabruck vyrostl u přechodu přes řeku Vöcklu, který dal městu jméno. Nejstarší písemná stopa v okolí vede do Schöndorfu: roku 823 je tam doložen kostel. Samotný Vöcklabruck se objevuje v listině salcburského arcibiskupství z roku 1134. Pilgrim z Wengu tehdy získal most přes Vöcklu a svěřil jej pod ochranu Salcburku. Listina z roku 1143 už zmiňuje město, špitál a kostel sv. Jiljí. Středověké jádro dodnes rámují Horní a Dolní městská věž. Jejich heraldická výzdoba souvisí s císařem Maxmiliánem I.; fresky dvorního stavitele Jörga Kolderera z roku 1502 byly znovu objeveny při opravách v letech 1957–1958. Vöcklabruck tak vypráví dějiny obchodu, městské péče i císařské reprezentace. Díky poloze mezi údolím Vöckly a jezery bývá označován za bránu do Solné komory."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Vöcklabruck – Stadt der zwei Türme am Tor zum Salzkammergut | Europe Explorer",
    "description": "Entdecken Sie Vöcklabruck mit seinem historischen Stadtplatz, den beiden Stadttürmen und Fresken aus der Zeit Kaiser Maximilians I.",
    "kicker": "Zwei historische Türme am Weg ins Salzkammergut",
    "lead": "Vöcklabruck entwickelte sich an einem wichtigen Übergang über die Vöckla. Der historische Stadtplatz wird bis heute von zwei Stadttürmen geprägt, deren Wappen und Fresken an die Zeit Kaiser Maximilians I. erinnern.",
    "support": "Entdecken Sie die Altstadt, die Stadttürme und weitere Orte der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Vöcklabruck auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Name von einer Brücke erzählt",
    "factLabel": "Schon gewusst?",
    "fact": "Eine Urkunde von 1143 bezeichnet Vöcklabruck bereits als Stadt und erwähnt das Spital sowie die Ägidiuskirche.",
    "imageAlt": "Historischer Stadtplatz von Vöcklabruck mit dem Oberen Stadtturm",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Vöcklabruck verdankt seinen Namen einer Brücke über die Vöckla. Die älteste urkundliche Spur der Umgebung führt nach Schöndorf: Für 823 ist dort eine Kirche belegt. Vöcklabruck erscheint 1134 in einer Urkunde des Erzstifts Salzburg. Pilgrim von Weng kaufte die Brücke und stellte sie unter Salzburger Schutz. Eine Urkunde von 1143 nennt Stadt, Spital und Ägidiuskirche. Das mittelalterliche Zentrum prägen bis heute der Obere und der Untere Stadtturm. Ihre Wappenbilder stehen mit Kaiser Maximilian I. in Verbindung. Bei Restaurierungen 1957/58 wurden Fresken des Hofbaumeisters Jörg Kolderer aus dem Jahr 1502 wiederentdeckt. Die Türme erzählen von Handel, Fürsorge und habsburgischer Repräsentation. Zwischen Vöcklatal und Salzkammergut gilt Vöcklabruck als Tor zur Seenlandschaft."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Vöcklabruck – the town of two towers and gateway to the Salzkammergut | Europe Explorer",
    "description": "Explore Vöcklabruck’s historic square, its two medieval gate towers and frescoes connected with Emperor Maximilian I.",
    "kicker": "Two historic towers mark the way to the Salzkammergut",
    "lead": "Vöcklabruck grew around an important crossing of the River Vöckla. Its historic square is still framed by two town towers, whose heraldic decoration and rare frescoes recall the age of Emperor Maximilian I.",
    "support": "Explore the historic centre, the town towers and other nearby places on the Europe Explorer map.",
    "cta": "Explore Vöcklabruck on the map",
    "storyTitle": "A town whose name began with a bridge",
    "factLabel": "Did you know?",
    "fact": "A charter from 1143 already calls Vöcklabruck a town and mentions its hospital and Church of St Giles.",
    "imageAlt": "Vöcklabruck’s historic Stadtplatz with the Upper Town Tower",
    "back": "Back to the Upper Austria guide",
    "story": "Vöcklabruck takes its name from a bridge over the River Vöckla. The earliest written record nearby concerns Schöndorf: a church there is documented in 823. Vöcklabruck appears in a Salzburg charter of 1134, when Pilgrim of Weng acquired the bridge and placed it under Salzburg’s protection. A charter in 1143 refers to a town, a hospital and the Church of St Giles. The medieval centre is framed by two gate towers, the Upper and Lower Town Towers. Their heraldic decoration is linked to Emperor Maximilian I. During restoration in 1957–58, frescoes by court architect Jörg Kolderer, dating from 1502, were rediscovered. The towers preserve memories of trade, civic care and imperial representation. Between the Vöckla valley and the Salzkammergut, Vöcklabruck is a gateway to the lake district."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Vöcklabruck – la ciudad de las dos torres, puerta del Salzkammergut | Europe Explorer",
    "description": "Descubre la plaza histórica de Vöcklabruck, sus dos torres medievales y los frescos vinculados al emperador Maximiliano I.",
    "kicker": "Dos torres históricas señalan el camino al Salzkammergut",
    "lead": "Vöcklabruck creció junto a un importante paso sobre el río Vöckla. Su plaza histórica sigue enmarcada por dos torres, cuyos escudos y frescos conservan la memoria de la época del emperador Maximiliano I.",
    "support": "Explora el centro histórico, las torres y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Vöcklabruck en el mapa",
    "storyTitle": "Una ciudad cuyo nombre nació junto a un puente",
    "factLabel": "¿Sabías que…?",
    "fact": "Un documento de 1143 ya denomina ciudad a Vöcklabruck y menciona su hospital y la iglesia de San Gil.",
    "imageAlt": "Plaza histórica de Vöcklabruck con la Torre Superior",
    "back": "Volver a la guía de Alta Austria",
    "story": "Vöcklabruck debe su nombre a un puente sobre el río Vöckla. En Schöndorf se documenta una iglesia en 823. La ciudad aparece en un documento del arzobispado de Salzburgo de 1134, cuando Pilgrim de Weng adquirió el puente y lo puso bajo su protección. Otro documento, de 1143, menciona ya una ciudad, un hospital y la iglesia de San Gil. El centro medieval conserva dos torres-puerta, la Torre Superior y la Inferior. Sus decoraciones heráldicas están vinculadas al emperador Maximiliano I. Durante las restauraciones de 1957 y 1958 reaparecieron frescos de 1502 del arquitecto Jörg Kolderer. Las torres cuentan una historia de comercio, asistencia y representación imperial. Entre el valle del Vöckla y el Salzkammergut, Vöcklabruck abre la puerta a los lagos."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Vöcklabruck – la ville aux deux tours, porte du Salzkammergut | Europe Explorer",
    "description": "Découvrez la place historique de Vöcklabruck, ses deux tours médiévales et leurs fresques liées à l’empereur Maximilien Ier.",
    "kicker": "Deux tours historiques sur la route du Salzkammergut",
    "lead": "Vöcklabruck s’est développée autour d’un passage important sur la Vöckla. Sa place historique reste encadrée par deux tours dont les armoiries et les fresques évoquent l’époque de l’empereur Maximilien Ier.",
    "support": "Explorez le centre historique, les tours et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Vöcklabruck sur la carte",
    "storyTitle": "Une ville dont le nom vient d’un pont",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un acte de 1143 qualifie déjà Vöcklabruck de ville et mentionne son hôpital ainsi que l’église Saint-Gilles.",
    "imageAlt": "Place historique de Vöcklabruck avec la tour supérieure",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Vöcklabruck tire son nom d’un pont sur la Vöckla. Une église de Schöndorf est attestée en 823. Vöcklabruck apparaît dans un acte de l’archevêché de Salzbourg en 1134, lorsque Pilgrim de Weng acquiert le pont et le place sous la protection de Salzbourg. Un acte de 1143 mentionne déjà une ville, un hôpital et l’église Saint-Gilles. Le centre médiéval reste encadré par deux tours-portes, la tour supérieure et la tour inférieure. Leurs décors héraldiques sont liés à l’empereur Maximilien Ier. Lors des restaurations de 1957 et 1958, des fresques de 1502 dues à l’architecte Jörg Kolderer furent redécouvertes. Ces tours évoquent le commerce, l’assistance et la représentation impériale. Entre la vallée de la Vöckla et le Salzkammergut, Vöcklabruck ouvre la voie vers les lacs."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Vöcklabruck – la città delle due torri, porta del Salzkammergut | Europe Explorer",
    "description": "Scopri la piazza storica di Vöcklabruck, le due torri medievali e gli affreschi legati all’imperatore Massimiliano I.",
    "kicker": "Due torri storiche sulla via del Salzkammergut",
    "lead": "Vöcklabruck si sviluppò attorno a un importante attraversamento della Vöckla. La piazza storica è ancora delimitata da due torri, i cui stemmi e affreschi ricordano l’epoca dell’imperatore Massimiliano I.",
    "support": "Esplora il centro storico, le torri e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Vöcklabruck sulla mappa",
    "storyTitle": "Una città il cui nome nacque da un ponte",
    "factLabel": "Lo sapevi?",
    "fact": "Un documento del 1143 definisce già Vöcklabruck una città e cita l’ospedale e la chiesa di Sant’Egidio.",
    "imageAlt": "Piazza storica di Vöcklabruck con la Torre Superiore",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Vöcklabruck deve il suo nome a un ponte sul fiume Vöckla. La più antica testimonianza riguarda Schöndorf: nel 823 vi è documentata una chiesa. Vöcklabruck compare in un atto dell’arcivescovado di Salisburgo del 1134, quando Pilgrim von Weng acquistò il ponte e lo pose sotto la protezione di Salisburgo. Un documento del 1143 cita una città, un ospedale e la chiesa di Sant’Egidio. Il centro medievale è delimitato da due torri-porta, la Torre Superiore e quella Inferiore. Le decorazioni araldiche sono legate all’imperatore Massimiliano I. Durante i restauri del 1957–58 furono riscoperte le pitture del 1502 dell’architetto Jörg Kolderer. Le torri ricordano commercio, assistenza e rappresentanza imperiale. Tra la valle della Vöckla e il Salzkammergut, Vöcklabruck è una porta verso i laghi."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Vöcklabruck – stad van twee torens en toegangspoort tot het Salzkammergut | Europe Explorer",
    "description": "Ontdek het historische plein van Vöcklabruck, de twee middeleeuwse poorttorens en fresco’s uit de tijd van keizer Maximiliaan I.",
    "kicker": "Twee historische torens aan de route naar het Salzkammergut",
    "lead": "Vöcklabruck groeide bij een belangrijke oversteek van de rivier de Vöckla. Het historische plein wordt nog altijd geflankeerd door twee stadstorens, waarvan de wapens en fresco’s herinneren aan de tijd van keizer Maximiliaan I.",
    "support": "Verken het historische centrum, de stadstorens en andere plekken in de omgeving op de kaart van Europe Explorer.",
    "cta": "Ontdek Vöcklabruck op de kaart",
    "storyTitle": "Een stad waarvan de naam bij een brug begon",
    "factLabel": "Wist je dat?",
    "fact": "Een oorkonde uit 1143 noemt Vöcklabruck al een stad en vermeldt het hospitaal en de Sint-Egidiuskerk.",
    "imageAlt": "Historisch Stadtplatz in Vöcklabruck met de Bovenste Stadstoren",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Vöcklabruck dankt zijn naam aan een brug over de Vöckla. De oudste verwijzing gaat over Schöndorf: daar wordt in 823 een kerk vermeld. Vöcklabruck verschijnt in een oorkonde van het aartsbisdom Salzburg uit 1134. Pilgrim von Weng verwierf de brug en plaatste die onder bescherming van Salzburg. Een oorkonde uit 1143 noemt een stad, een hospitaal en de Sint-Egidiuskerk. Het centrum wordt gekenmerkt door twee poorttorens: de Bovenste en de Onderste Stadstoren. Hun heraldische afbeeldingen houden verband met keizer Maximiliaan I. Bij restauraties in 1957 en 1958 kwamen fresco’s uit 1502 van hofarchitect Jörg Kolderer aan het licht. De torens vertellen over handel, zorg en keizerlijke representatie. Tussen het Vöckladal en het Salzkammergut vormt Vöcklabruck een toegangspoort tot de meren."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Vöcklabruck</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Vöcklabruck',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.45698, longitude: 13.43198 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Vöcklabruck', item: canonical }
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
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Vöcklabruck</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="507" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
