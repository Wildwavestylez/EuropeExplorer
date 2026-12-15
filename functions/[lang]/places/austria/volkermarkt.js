import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/volkermarkt'
const DESTINATION_ID = 'at-volkermarkt'
const CENTER = { lat: '46.659700', lon: '14.634150', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/V%C3%B6lkermarkt%2C_kerk_positie1_foto1_2011-07-22_12.50.jpg/960px-V%C3%B6lkermarkt%2C_kerk_positie1_foto1_2011-07-22_12.50.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:V%C3%B6lkermarkt,_kerk_positie1_foto1_2011-07-22_12.50.jpg",
  "author": "Michielverbeek",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 1280
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Völkermarkt – středověké obchodní město nad Drávou | Europe Explorer",
    "description": "Objevte Völkermarkt v Korutanech: historické náměstí, kostel sv. Máří Magdalény, gotickou radnici a příběh starých obchodních cest.",
    "kicker": "Středověké město na obchodních cestách jižních Korutan",
    "lead": "Völkermarkt vyrostl nad Drávou na křižovatce cest mezi Korutany a Jauntalem. Historické náměstí, kostel sv. Máří Magdalény a stará radnice připomínají dobu, kdy zdejší trh patřil k významným centrům země.",
    "support": "Prozkoumejte historické centrum, kostel sv. Máří Magdalény i další místa Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Völkermarkt na mapě",
    "storyTitle": "Město, které vyrostlo u mostu přes Drávu",
    "factLabel": "Věděli jste?",
    "fact": "Völkermarkt je písemně doložen jako město už 16. srpna 1252. Jeho stará radnice na Dolním náměstí získala podobu roku 1499.",
    "imageAlt": "Věž a historická zástavba u farního kostela sv. Máří Magdalény ve Völkermarktu.",
    "back": "Zpět do Korutan",
    "story": "Völkermarkt vyrostl na křižovatce cest v jižních Korutanech. Původní tržní osada u kostela sv. Ruprechta je doložena už na počátku 12. století; roku 1217 zde vznikl most přes Drávu a vévoda Bernard ze Spanheimu nechal roku 1231 založit výhodněji položené opevněné sídlo. Dne 16. srpna 1252 je Völkermarkt poprvé výslovně označen jako město. Obchodní rozkvět připomíná někdejší mincovna i gotické staré městské jádro. Farní kostel sv. Máří Magdalény začali měšťané stavět roku 1240 jako románskou baziliku; po požáru roku 1308 získal pozdně gotickou podobu. Radnice na Dolním náměstí byla dokončena roku 1499 a dodnes uchovává podloubí s kamennými arkádami. Nad Drávou se město otevírá k vodní nádrži a krajině Jauntalu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Völkermarkt – mittelalterliche Handelsstadt über der Drau | Europe Explorer",
    "description": "Entdecken Sie Völkermarkt in Kärnten: den historischen Hauptplatz, die Stadtpfarrkirche St. Maria Magdalena und das spätgotische Alte Rathaus.",
    "kicker": "Historische Handelsstadt im Jauntal",
    "lead": "Völkermarkt entstand über der Drau an alten Handelswegen Südkärntens. Hauptplatz, Stadtpfarrkirche und das spätgotische Rathaus erzählen von einer Zeit, in der der Markt zu den bedeutenden Städten des Landes zählte.",
    "support": "Entdecken Sie den Hauptplatz, die Stadtpfarrkirche St. Maria Magdalena und weitere Orte Kärntens auf der Europe-Explorer-Karte.",
    "cta": "Völkermarkt auf der Karte entdecken",
    "storyTitle": "Eine Stadt, gewachsen an der Drau-Brücke",
    "factLabel": "Schon gewusst?",
    "fact": "Völkermarkt wurde am 16. August 1252 erstmals ausdrücklich als Stadt bezeichnet. Das Alte Rathaus am Unteren Hauptplatz erhielt 1499 seine prägende Gestalt.",
    "imageAlt": "Turm und historische Häuser bei der Stadtpfarrkirche St. Maria Magdalena in Völkermarkt.",
    "back": "Zurück nach Kärnten",
    "story": "Völkermarkt entstand an alten Handelswegen in Südkärnten. Eine Marktsiedlung bei St. Ruprecht ist bereits im frühen 12. Jahrhundert belegt. 1217 entstand eine Brücke über die Drau; 1231 ließ Herzog Bernhard von Spanheim eine strategisch günstigere, befestigte Siedlung anlegen. Am 16. August 1252 erscheint Völkermarkt erstmals ausdrücklich als Stadt. Die frühere Münzstätte und der mittelalterliche Stadtkern erinnern an die Bedeutung des Handels. Die Stadtpfarrkirche St. Maria Magdalena begannen Bürger 1240 als romanische Basilika; nach einem Brand 1308 wurde sie spätgotisch erneuert. Das Alte Rathaus am Unteren Hauptplatz erhielt 1499 seine prägende Gestalt. Sein Erdgeschoss bewahrt einen Laubengang mit steinernen Arkaden. Oberhalb der Drau öffnet sich die Stadt zum Stausee und zum Jauntal."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Völkermarkt – a medieval trading town above the Drau | Europe Explorer",
    "description": "Explore Völkermarkt in Carinthia, from its historic main square and St Mary Magdalene’s Church to the arcaded Old Town Hall.",
    "kicker": "A medieval crossroads in southern Carinthia",
    "lead": "Völkermarkt grew above the Drau where historic routes crossed southern Carinthia. Its main square, parish church and late-Gothic town hall recall the days when this market town ranked among the region’s important centres.",
    "support": "Explore the historic centre, St Mary Magdalene’s Church and other Carinthian places on the Europe Explorer map.",
    "cta": "Explore Völkermarkt on the map",
    "storyTitle": "A town shaped by a bridge across the Drau",
    "factLabel": "Did you know?",
    "fact": "Völkermarkt was first explicitly recorded as a town on 16 August 1252. The Old Town Hall on the Lower Main Square took its defining form in 1499.",
    "imageAlt": "The tower and historic streets beside the parish church of St Mary Magdalene in Völkermarkt.",
    "back": "Back to Carinthia",
    "story": "Völkermarkt grew where historic trade routes met in southern Carinthia. A market near St Rupert’s Church is recorded in the early 12th century. A bridge across the Drau followed in 1217, and Duke Bernhard of Spanheim established a fortified settlement on a strategic site in 1231. On 16 August 1252, Völkermarkt was first explicitly documented as a town. Its former mint and medieval streets recall the importance of trade. Citizens began the parish church of St Mary Magdalene in 1240 as a Romanesque basilica; after a fire in 1308 it was rebuilt in Late Gothic form. The Old Town Hall on the Lower Main Square took shape in 1499, and its ground floor still preserves an arcaded loggia. Above the Drau, the town opens towards the reservoir and the Jaun Valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Völkermarkt – ciudad comercial medieval sobre el Drava | Europe Explorer",
    "description": "Descubre Völkermarkt, en Carintia: su plaza histórica, la iglesia de Santa María Magdalena y el antiguo ayuntamiento gótico.",
    "kicker": "Un cruce medieval en el sur de Carintia",
    "lead": "Völkermarkt creció sobre el Drava, en el cruce de antiguas rutas del sur de Carintia. Su plaza, la iglesia parroquial y el ayuntamiento gótico recuerdan la época en que el mercado fue uno de los centros importantes de la región.",
    "support": "Explora el centro histórico, la iglesia de Santa María Magdalena y otros lugares de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Völkermarkt en el mapa",
    "storyTitle": "Una ciudad nacida junto al puente del Drava",
    "factLabel": "¿Sabías que…?",
    "fact": "Völkermarkt aparece expresamente como ciudad en un documento del 16 de agosto de 1252. El antiguo ayuntamiento adquirió su forma característica en 1499.",
    "imageAlt": "La torre y las calles históricas junto a la iglesia parroquial de Santa María Magdalena en Völkermarkt.",
    "back": "Volver a Carintia",
    "story": "Völkermarkt nació en un cruce de rutas comerciales del sur de Carintia. A comienzos del siglo XII ya se documenta un mercado junto a la iglesia de San Ruperto. En 1217 se construyó un puente sobre el Drava y, en 1231, el duque Bernardo de Spanheim impulsó un asentamiento fortificado en una posición estratégica. El 16 de agosto de 1252 la localidad aparece por primera vez como ciudad. La antigua ceca y el trazado medieval recuerdan su pasado mercantil. Los vecinos comenzaron en 1240 la iglesia de Santa María Magdalena como basílica románica; tras un incendio en 1308 fue reconstruida en estilo gótico tardío. El antiguo ayuntamiento de la Plaza Mayor Baja adquirió su forma característica en 1499 y conserva una galería porticada. Sobre el Drava, la ciudad se abre al embalse y al valle de Jaun."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Völkermarkt – cité marchande médiévale au-dessus de la Drave | Europe Explorer",
    "description": "Découvrez Völkermarkt en Carinthie : sa place historique, l’église Sainte-Marie-Madeleine et l’ancien hôtel de ville gothique.",
    "kicker": "Un carrefour médiéval en Carinthie méridionale",
    "lead": "Völkermarkt s’est développé au-dessus de la Drave, au croisement des routes de Carinthie méridionale. Sa place historique, son église paroissiale et son ancien hôtel de ville rappellent l’importance de ce marché médiéval.",
    "support": "Explorez le centre historique, l’église Sainte-Marie-Madeleine et d’autres lieux de Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer Völkermarkt sur la carte",
    "storyTitle": "Une ville née près du pont sur la Drave",
    "factLabel": "Le saviez-vous ?",
    "fact": "Völkermarkt est explicitement cité comme ville le 16 août 1252. L’ancien hôtel de ville a pris sa forme caractéristique en 1499.",
    "imageAlt": "La tour et les rues anciennes près de l’église paroissiale Sainte-Marie-Madeleine à Völkermarkt.",
    "back": "Retour en Carinthie",
    "story": "Völkermarkt s’est développé au croisement des routes commerciales de Carinthie méridionale. Un marché près de l’église Saint-Rupert est attesté dès le début du XIIe siècle. Un pont sur la Drave fut construit en 1217, puis le duc Bernard de Spanheim fit établir en 1231 un habitat fortifié. Le 16 août 1252, Völkermarkt est cité comme ville. L’ancienne monnaie et le tissu médiéval rappellent son rôle marchand. Les habitants commencèrent en 1240 l’église Sainte-Marie-Madeleine, basilique romane ; après un incendie en 1308, elle fut reconstruite en style gothique tardif. L’ancien hôtel de ville, sur la place basse, prit sa forme actuelle en 1499. Son rez-de-chaussée conserve une galerie à arcades. Au-dessus de la Drave, la ville s’ouvre sur le réservoir et la vallée du Jaun."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Völkermarkt – città mercantile medievale sopra la Drava | Europe Explorer",
    "description": "Scopri Völkermarkt in Carinzia: la piazza storica, la chiesa di Santa Maria Maddalena e il municipio tardogotico.",
    "kicker": "Un crocevia medievale nella Carinzia meridionale",
    "lead": "Völkermarkt si sviluppò sopra la Drava, all’incrocio delle antiche vie della Carinzia meridionale. La piazza, la chiesa parrocchiale e il municipio tardogotico ricordano l’epoca in cui il mercato era un centro importante della regione.",
    "support": "Esplora il centro storico, la chiesa di Santa Maria Maddalena e altri luoghi della Carinzia sulla mappa Europe Explorer.",
    "cta": "Esplora Völkermarkt sulla mappa",
    "storyTitle": "Una città cresciuta accanto al ponte sulla Drava",
    "factLabel": "Lo sapevi?",
    "fact": "Völkermarkt è attestata esplicitamente come città il 16 agosto 1252. Il vecchio municipio assunse la sua forma caratteristica nel 1499.",
    "imageAlt": "La torre e le vie storiche accanto alla chiesa parrocchiale di Santa Maria Maddalena a Völkermarkt.",
    "back": "Torna in Carinzia",
    "story": "Völkermarkt nacque all’incrocio di antiche vie commerciali della Carinzia meridionale. Un mercato presso San Ruperto è documentato all’inizio del XII secolo. Nel 1217 fu costruito un ponte sulla Drava e nel 1231 il duca Bernardo di Spanheim promosse un insediamento fortificato in posizione strategica. Il 16 agosto 1252 Völkermarkt è attestata per la prima volta come città. L’antica zecca e il tessuto medievale ricordano il suo passato commerciale. I cittadini avviarono nel 1240 la chiesa di Santa Maria Maddalena come basilica romanica; dopo un incendio nel 1308 fu ricostruita in forme tardogotiche. Il vecchio municipio sulla Piazza Bassa assunse il suo aspetto nel 1499 e conserva un loggiato con arcate in pietra. Sopra la Drava, la città si apre verso il bacino e la valle dello Jaun."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Völkermarkt – middeleeuwse handelsstad boven de Drau | Europe Explorer",
    "description": "Ontdek Völkermarkt in Karinthië: het historische plein, de kerk van Maria Magdalena en het laatgotische Oude Stadhuis.",
    "kicker": "Een middeleeuws kruispunt in Zuid-Karinthië",
    "lead": "Völkermarkt groeide boven de Drau op het kruispunt van oude handelsroutes in Zuid-Karinthië. Het historische plein, de parochiekerk en het gotische stadhuis herinneren aan de tijd waarin de marktstad een belangrijk regionaal centrum was.",
    "support": "Verken het historische centrum, de kerk van Maria Magdalena en andere plaatsen in Karinthië op de kaart van Europe Explorer.",
    "cta": "Ontdek Völkermarkt op de kaart",
    "storyTitle": "Een stad ontstaan bij de brug over de Drau",
    "factLabel": "Wist je dat?",
    "fact": "Völkermarkt werd op 16 augustus 1252 voor het eerst uitdrukkelijk als stad vermeld. Het Oude Stadhuis kreeg zijn kenmerkende vorm in 1499.",
    "imageAlt": "De toren en historische straten bij de parochiekerk van Maria Magdalena in Völkermarkt.",
    "back": "Terug naar Karinthië",
    "story": "Völkermarkt ontstond op het kruispunt van oude handelsroutes in Zuid-Karinthië. Bij de kerk van St. Rupert lag al vroeg in de twaalfde eeuw een markt. In 1217 werd een brug over de Drau gebouwd; in 1231 liet hertog Bernhard van Spanheim op een strategische plek een versterkte nederzetting aanleggen. Op 16 augustus 1252 werd Völkermarkt voor het eerst als stad vermeld. De vroegere muntslag en het middeleeuwse stratenpatroon herinneren aan het handelsverleden. De inwoners begonnen in 1240 met de bouw van de kerk van Maria Magdalena als romaanse basiliek; na een brand in 1308 werd zij laatgotisch herbouwd. Het Oude Stadhuis aan de Unterer Hauptplatz kreeg in 1499 zijn kenmerkende vorm. De arcadegang bleef bewaard. Boven de Drau opent de stad zich naar het stuwmeer en het Jauntal."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Völkermarkt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Völkermarkt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.6597, longitude: 14.63415 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Völkermarkt', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Völkermarkt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="639" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
