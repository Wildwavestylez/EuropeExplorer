import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-andrae-im-lavanttal'
const DESTINATION_ID = 'at-st-andrae-im-lavanttal'
const CENTER = { lat: '46.76506', lon: '14.82304', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Sankt_Andrae_Lavanttal_Maria_Loreto.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Sankt_Andrae_Lavanttal_Maria_Loreto.jpg",
  "author": "Hubert Isopp",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 744,
  "height": 992
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "St. Andrä im Lavanttal – bývalé biskupské město a bazilika Maria Loreto | Europe Explorer",
    "description": "Poznejte St. Andrä v Korutanech: bývalou katedrálu sv. Ondřeje, poutní baziliku Maria Loreto a stopy středověkého opevnění.",
    "kicker": "Bývalé biskupské město na terase nad řekou Lavant",
    "lead": "St. Andrä vyrostlo kolem starobylého kostela sv. Ondřeje a po staletí bylo sídlem biskupů z Lavantu. Jeho historickou siluetu dodnes určují někdejší katedrála a poutní bazilika Maria Loreto.",
    "support": "Prozkoumejte historické jádro St. Andrä a jeho polohu v údolí Lavant na mapě Europe Exploreru.",
    "cta": "Prozkoumat St. Andrä na mapě",
    "storyTitle": "Bývalé biskupské sídlo mezi katedrálou a poutní bazilikou",
    "imageAlt": "Poutní bazilika Maria Loreto se dvěma věžemi ve městě St. Andrä im Lavanttal.",
    "back": "Zpět do Korutan",
    "story": "Na terase nad řekou Lavant se po staletí soustředil duchovní život dolního Lavanttalu. Kostel sv. Ondřeje patří k nejstarším sakrálním místům Korutan a písemně je doložen už roku 890. Když zde roku 1228 vzniklo biskupství Lavant, stal se katedrálou a St. Andrä sídlem biskupů až do roku 1859. Jako město je místo doloženo roku 1289; roku 1339 získalo právo na opevnění. Z někdejších hradeb zůstaly úseky zdiva i východní brána. Druhou dominantou je poutní bazilika Maria Loreto ze 17. století, povýšená roku 2014 na basilica minor. V její loretské kapli se uctívá Černá Madona. Bývalá katedrála, středověké opevnění a mariánské poutní místo dodnes vyprávějí příběh města, v němž se po staletí prolínaly církevní dějiny s životem údolí.",
    "factLabel": "Zajímavost:",
    "fact": "Kostel sv. Ondřeje sloužil jako katedrála biskupství Lavant více než šest století."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "St. Andrä im Lavanttal – ehemalige Bischofsstadt und Basilika Maria Loreto | Europe Explorer",
    "description": "Entdecken Sie St. Andrä in Kärnten: den ehemaligen Dom St. Andreas, die Wallfahrtsbasilika Maria Loreto und mittelalterliche Stadtmauerreste.",
    "kicker": "Ehemalige Bischofsstadt auf einer Terrasse über der Lavant",
    "lead": "St. Andrä entstand rund um die alte Andreaskirche und war über Jahrhunderte Sitz der Bischöfe von Lavant. Bis heute prägen der ehemalige Dom und die Wallfahrtsbasilika Maria Loreto das Stadtbild.",
    "support": "Entdecken Sie die Altstadt von St. Andrä und ihre Lage im Lavanttal auf der Europe-Explorer-Karte.",
    "cta": "St. Andrä auf der Karte entdecken",
    "storyTitle": "Eine Bischofsstadt zwischen Dom und Wallfahrtsbasilika",
    "imageAlt": "Die Wallfahrtsbasilika Maria Loreto mit ihren beiden Türmen in St. Andrä im Lavanttal.",
    "back": "Zurück nach Kärnten",
    "story": "Auf einer Terrasse über der Lavant lag über Jahrhunderte das geistliche Zentrum des unteren Lavanttals. Die Kirche St. Andreas zählt zu Kärntens ältesten Sakralbauten und ist bereits 890 urkundlich belegt. Mit der Gründung des Bistums Lavant 1228 wurde sie zur Kathedrale und St. Andrä zum Bischofssitz – bis 1859. Als Stadt erscheint der Ort 1289 in einer Urkunde; 1339 erhielt der Salzburger Erzbischof das Recht, ihn zu befestigen. Reste der Stadtmauer und das östliche Stadttor erinnern an diese Epoche. Das Stadtbild prägt auch die Wallfahrtskirche Maria Loreto aus dem 17. Jahrhundert. Sie wurde 2014 zur Basilica minor erhoben; in ihrer Loreto-Kapelle wird die Schwarze Madonna verehrt. Dom, Stadtmauer und Marienheiligtum erzählen von Kirchengeschichte und dem Leben im Tal.",
    "factLabel": "Wissenswert:",
    "fact": "Die Andreaskirche war mehr als sechs Jahrhunderte lang Kathedrale des Bistums Lavant."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "St. Andrä im Lavanttal – former bishop’s town and Maria Loreto Basilica | Europe Explorer",
    "description": "Explore St. Andrä in Carinthia: its former cathedral of St Andrew, Maria Loreto pilgrimage basilica and surviving medieval town walls.",
    "kicker": "A former bishop’s town on a terrace above the Lavant",
    "lead": "St. Andrä grew around the ancient Church of St Andrew and served for centuries as the seat of the bishops of Lavant. Its former cathedral and the pilgrimage basilica of Maria Loreto still define the townscape.",
    "support": "Explore the historic heart of St. Andrä and its setting in the Lavant Valley on the Europe Explorer map.",
    "cta": "Explore St. Andrä on the map",
    "storyTitle": "A former bishop’s seat between cathedral and pilgrimage shrine",
    "imageAlt": "The twin-towered pilgrimage Basilica of Maria Loreto in St. Andrä im Lavanttal.",
    "back": "Back to Carinthia",
    "story": "For centuries, a terrace above the Lavant was the spiritual centre of the lower Lavant Valley. The Church of St Andrew is among Carinthia’s oldest sacred sites and is documented in 890. When the Diocese of Lavant was founded in 1228, the church became its cathedral and St. Andrä the bishops’ seat until 1859. The town is recorded in 1289; in 1339, the Archbishop of Salzburg received permission to fortify it. Surviving wall sections and the eastern town gate recall that medieval past. Another defining landmark is the seventeenth-century pilgrimage church of Maria Loreto, raised to minor basilica status in 2014. Its Loreto Chapel houses the revered Black Madonna. The former cathedral, town defences and shrine reflect the town’s ecclesiastical past.",
    "factLabel": "Did you know?",
    "fact": "The Church of St Andrew served as the cathedral of the Diocese of Lavant for more than six centuries."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "St. Andrä im Lavanttal – antigua sede episcopal y basílica Maria Loreto | Europe Explorer",
    "description": "Descubre St. Andrä, en Carintia: la antigua catedral de San Andrés, la basílica de peregrinación Maria Loreto y las murallas medievales.",
    "kicker": "Antigua ciudad episcopal en una terraza sobre el río Lavant",
    "lead": "St. Andrä creció alrededor de la antigua iglesia de San Andrés y fue durante siglos sede de los obispos de Lavant. La antigua catedral y la basílica de peregrinación Maria Loreto siguen definiendo su perfil urbano.",
    "support": "Explora el centro histórico de St. Andrä y su entorno en el valle del Lavant con el mapa de Europe Explorer.",
    "cta": "Explorar St. Andrä en el mapa",
    "storyTitle": "Una antigua sede episcopal entre catedral y santuario",
    "imageAlt": "La basílica de peregrinación Maria Loreto, con sus dos torres, en St. Andrä im Lavanttal.",
    "back": "Volver a Carintia",
    "story": "Durante siglos, una terraza sobre el río Lavant fue el centro espiritual del valle bajo. La iglesia de San Andrés figura entre los templos más antiguos de Carintia y está documentada en el año 890. Al fundarse la diócesis de Lavant en 1228, se convirtió en catedral y St. Andrä pasó a ser residencia episcopal hasta 1859. La localidad aparece como ciudad en 1289; en 1339 el arzobispo de Salzburgo obtuvo el derecho a fortificarla. Algunos tramos de muralla y la puerta oriental aún recuerdan aquel pasado medieval. Otra gran referencia es la iglesia de peregrinación Maria Loreto, construida en el siglo XVII y elevada a basílica menor en 2014. En su capilla de Loreto se venera la Virgen Negra. La catedral, las murallas y el santuario cuentan la historia religiosa de la ciudad.",
    "factLabel": "Un dato histórico:",
    "fact": "La iglesia de San Andrés fue catedral de la diócesis de Lavant durante más de seis siglos."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "St. Andrä im Lavanttal – ancienne cité épiscopale et basilique Maria Loreto | Europe Explorer",
    "description": "Découvrez St. Andrä en Carinthie : l’ancienne cathédrale Saint-André, la basilique de pèlerinage Maria Loreto et les vestiges des remparts.",
    "kicker": "Une ancienne cité épiscopale sur une terrasse au-dessus de la Lavant",
    "lead": "St. Andrä s’est développé autour de l’ancienne église Saint-André et fut pendant des siècles le siège des évêques de Lavant. L’ancienne cathédrale et la basilique de pèlerinage Maria Loreto marquent encore la ville.",
    "support": "Explorez le cœur historique de St. Andrä et son cadre dans la vallée de la Lavant sur la carte Europe Explorer.",
    "cta": "Explorer St. Andrä sur la carte",
    "storyTitle": "Une ancienne cité épiscopale entre cathédrale et sanctuaire",
    "imageAlt": "La basilique de pèlerinage Maria Loreto et ses deux tours à St. Andrä im Lavanttal.",
    "back": "Retour en Carinthie",
    "story": "Pendant des siècles, une terrasse dominant la Lavant fut le centre spirituel de la basse vallée. L’église Saint-André compte parmi les plus anciens sanctuaires de Carinthie et est attestée dès 890. À la fondation du diocèse de Lavant en 1228, elle devint cathédrale et St. Andrä siège épiscopal jusqu’en 1859. La localité est mentionnée comme ville en 1289 ; en 1339, l’archevêque de Salzbourg obtint le droit de la fortifier. Des fragments de remparts et la porte orientale rappellent encore cette époque. Autre monument emblématique, l’église de pèlerinage Maria Loreto date du XVIIe siècle et fut élevée au rang de basilique mineure en 2014. Sa chapelle de Lorette abrite la Vierge noire, toujours vénérée. Cathédrale, remparts et sanctuaire racontent l’histoire religieuse de la ville.",
    "factLabel": "À retenir :",
    "fact": "L’église Saint-André fut la cathédrale du diocèse de Lavant pendant plus de six siècles."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "St. Andrä im Lavanttal – antica sede vescovile e basilica Maria Loreto | Europe Explorer",
    "description": "Scopri St. Andrä in Carinzia: l’antica cattedrale di Sant’Andrea, la basilica di pellegrinaggio Maria Loreto e le mura medievali.",
    "kicker": "Un’antica città vescovile su una terrazza sopra la Lavant",
    "lead": "St. Andrä nacque attorno all’antica chiesa di Sant’Andrea e fu per secoli sede dei vescovi di Lavant. L’ex cattedrale e la basilica di pellegrinaggio Maria Loreto caratterizzano ancora il profilo della città.",
    "support": "Esplora il centro storico di St. Andrä e la sua posizione nella valle della Lavant sulla mappa Europe Explorer.",
    "cta": "Esplora St. Andrä sulla mappa",
    "storyTitle": "Un’antica sede vescovile tra cattedrale e santuario",
    "imageAlt": "La basilica di pellegrinaggio Maria Loreto con le sue due torri a St. Andrä im Lavanttal.",
    "back": "Torna in Carinzia",
    "story": "Per secoli una terrazza sopra la Lavant fu il centro spirituale della bassa valle. La chiesa di Sant’Andrea è tra i più antichi luoghi sacri della Carinzia ed è documentata già nell’890. Con la fondazione della diocesi di Lavant nel 1228, divenne cattedrale e St. Andrä sede dei vescovi fino al 1859. La località è attestata come città nel 1289; nel 1339 l’arcivescovo di Salisburgo ottenne il diritto di fortificarla. Tratti delle mura e la porta orientale ricordano ancora il passato medievale. Un altro simbolo è la chiesa di pellegrinaggio Maria Loreto, costruita nel XVII secolo e elevata a basilica minore nel 2014. Nella cappella di Loreto è venerata la Madonna Nera. Cattedrale, mura e santuario raccontano la storia religiosa della città.",
    "factLabel": "Da sapere:",
    "fact": "La chiesa di Sant’Andrea fu cattedrale della diocesi di Lavant per oltre sei secoli."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "St. Andrä im Lavanttal – voormalige bisschopsstad en Maria Loreto-basiliek | Europe Explorer",
    "description": "Ontdek St. Andrä in Karinthië: de voormalige Sint-Andreaskathedraal, de bedevaartbasiliek Maria Loreto en resten van de middeleeuwse stadsmuur.",
    "kicker": "Voormalige bisschopsstad op een terras boven de Lavant",
    "lead": "St. Andrä groeide rond de oude Sint-Andreaskerk en was eeuwenlang de zetel van de bisschoppen van Lavant. De voormalige kathedraal en de bedevaartbasiliek Maria Loreto bepalen nog altijd het stadsbeeld.",
    "support": "Ontdek het historische centrum van St. Andrä en de ligging in het Lavantdal op de kaart van Europe Explorer.",
    "cta": "Ontdek St. Andrä op de kaart",
    "storyTitle": "Een voormalige bisschopszetel tussen kathedraal en bedevaartskerk",
    "imageAlt": "De bedevaartbasiliek Maria Loreto met haar twee torens in St. Andrä im Lavanttal.",
    "back": "Terug naar Karinthië",
    "story": "Eeuwenlang was een terras boven de Lavant het geestelijke middelpunt van het lagere Lavantdal. De Sint-Andreaskerk behoort tot de oudste religieuze plaatsen van Karinthië en wordt al in 890 vermeld. Toen in 1228 het bisdom Lavant werd gesticht, werd de kerk een kathedraal en St. Andrä de bisschopszetel, tot 1859. De plaats wordt in 1289 als stad genoemd; in 1339 kreeg de aartsbisschop van Salzburg het recht haar te versterken. Resten van de stadsmuur en de oostelijke stadspoort herinneren aan die middeleeuwse tijd. Een tweede herkenningspunt is de zeventiende-eeuwse bedevaartskerk Maria Loreto, die in 2014 tot basilica minor werd verheven. In de Loreto-kapel wordt de Zwarte Madonna vereerd. Kathedraal, stadsmuur en Mariabedevaart vertellen over de kerkelijke geschiedenis van de stad.",
    "factLabel": "Wist je dat?",
    "fact": "De Sint-Andreaskerk was ruim zes eeuwen lang de kathedraal van het bisdom Lavant."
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
    '<span aria-hidden="true">›</span><span aria-current="page">St. Andrä im Lavanttal</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'St. Andrä im Lavanttal',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      alternateName: ['St. Andrä', 'Sankt Andrä im Lavanttal', 'St. Andrä/Lavanttal'],
      sameAs: ['https://st-andrae.info/en/geschichte/', 'https://st-andrae.info/en/historische-bauwerke/', 'https://www.kaernten.at/reiseziele/orte/st-andrae-im-lavanttal/', PHOTO.filePage],
      geo: { '@type': 'GeoCoordinates', latitude: 46.76829, longitude: 14.81991 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'St. Andrä im Lavanttal', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Andrä im Lavanttal</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
