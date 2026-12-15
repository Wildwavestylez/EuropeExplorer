import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/sankt-veit-an-der-glan'
const DESTINATION_ID = 'at-sankt-veit-an-der-glan'
const CENTER = { lat: '46.766886', lon: '14.356892', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sankt_Veit_an_der_Glan_Hauptplatz_1_Rathaus_SO-Ansicht_20092022_3002.jpg/960px-Sankt_Veit_an_der_Glan_Hauptplatz_1_Rathaus_SO-Ansicht_20092022_3002.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Sankt_Veit_an_der_Glan_Hauptplatz_1_Rathaus_SO-Ansicht_20092022_3002.jpg",
  "author": "Johann Jaritz",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 672
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Sankt Veit an der Glan – bývalé hlavní město Korutan | Europe Explorer",
    "description": "Objevte Sankt Veit an der Glan, někdejší korutanské hlavní město s historickým náměstím, barokní radnicí a tradicí Wiesenmarktu.",
    "kicker": "Bývalé vévodské město s živým historickým centrem",
    "lead": "Sankt Veit an der Glan spojuje středověké dědictví někdejšího korutanského hlavního města s barokní radnicí, měšťanskými domy a rušným náměstím Hauptplatz.",
    "support": "Prozkoumejte historické centrum, radnici i další místa Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Sankt Veit na mapě",
    "storyTitle": "Město, které bývalo srdcem Korutan",
    "factLabel": "Věděli jste?",
    "fact": "Sankt Veit byl hlavním městem Korutan až do roku 1518 a městská listina z roku 1224 jej již označuje jako město.",
    "imageAlt": "Barokní radnice na náměstí Hauptplatz v Sankt Veit an der Glan.",
    "back": "Zpět do Korutan",
    "story": "Sankt Veit an der Glan vyrostl na křižovatce cest v srdci Korutan. Listina z roku 1224 jej poprvé označuje jako město; dalšími doklady jsou nejstarší městská pečeť z roku 1281 a městské právo z roku 1308. Ve středověku zde sídlili korutanští vévodové ze Spanheimu a město se stalo politickým i obchodním centrem země. Do roku 1518 bylo hlavním městem Korutan. Bohatství přinášel obchod, řemesla, těžba železné rudy v okolí Hüttenbergu i mincovnictví. Zbytky středověkého opevnění rámují historické jádro s rozlehlým náměstím Hauptplatz, kašnou, morovým sloupem a měšťanskými domy. Nejvýraznější stavbou je radnice s barokní fasádou a arkádovým nádvořím. Každoročně město ožívá tradičním Wiesenmarktem, jehož kořeny sahají více než šest století do minulosti."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Sankt Veit an der Glan – die ehemalige Herzogstadt Kärntens | Europe Explorer",
    "description": "Entdecken Sie Sankt Veit an der Glan mit historischem Hauptplatz, barockem Rathaus und dem traditionsreichen Wiesenmarkt.",
    "kicker": "Ehemalige Herzogstadt mit lebendiger Altstadt",
    "lead": "Sankt Veit an der Glan verbindet das Erbe der einstigen Kärntner Landeshauptstadt mit einem barocken Rathaus, Bürgerhäusern und dem weiten Hauptplatz.",
    "support": "Entdecken Sie die Altstadt, das Rathaus und weitere Orte Kärntens auf der Europe-Explorer-Karte.",
    "cta": "Sankt Veit auf der Karte entdecken",
    "storyTitle": "Als St. Veit das Herz Kärntens war",
    "factLabel": "Schon gewusst?",
    "fact": "Bis 1518 war St. Veit Landeshauptstadt Kärntens; eine Urkunde von 1224 bezeichnet den Ort bereits als Stadt.",
    "imageAlt": "Das barocke Rathaus am Hauptplatz von Sankt Veit an der Glan.",
    "back": "Zurück nach Kärnten",
    "story": "Sankt Veit an der Glan entstand an alten Verkehrswegen im Herzen Kärntens. Eine Urkunde von 1224 bezeichnet den Ort erstmals als Stadt; das älteste Stadtsiegel stammt von 1281, das Stadtrecht von 1308. Im Mittelalter hielten die Kärntner Herzöge aus dem Geschlecht der Spanheimer hier Hof. St. Veit wurde zum politischen Zentrum und war bis 1518 Landeshauptstadt. Handel, Handwerk, Eisenbergbau bei Hüttenberg und Münzprägung brachten Wohlstand. Reste der mittelalterlichen Befestigung rahmen noch heute die Altstadt. Ihr Mittelpunkt ist der Hauptplatz mit Brunnen, Pestsäule und Bürgerhäusern. Das Rathaus beeindruckt mit barocker Fassade und Arkadenhof. Jedes Jahr belebt der traditionelle Wiesenmarkt die Stadt; seine Geschichte reicht mehr als sechs Jahrhunderte zurück."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Sankt Veit an der Glan – Carinthia’s former capital | Europe Explorer",
    "description": "Explore Sankt Veit an der Glan, Carinthia’s former capital, with its historic square, Baroque town hall and centuries-old Wiesenmarkt.",
    "kicker": "A former ducal town with a lively historic centre",
    "lead": "Sankt Veit an der Glan brings together the legacy of Carinthia’s former capital, a richly decorated Baroque town hall and the broad Hauptplatz.",
    "support": "Explore the historic centre, town hall and other Carinthian places on the Europe Explorer map.",
    "cta": "Explore Sankt Veit on the map",
    "storyTitle": "When this town was Carinthia’s capital",
    "factLabel": "Did you know?",
    "fact": "Sankt Veit remained Carinthia’s capital until 1518, while a document from 1224 already described it as a town.",
    "imageAlt": "The Baroque town hall on the Hauptplatz in Sankt Veit an der Glan.",
    "back": "Back to Carinthia",
    "story": "Sankt Veit an der Glan grew where old routes met in the heart of Carinthia. A document from 1224 first describes it as a town; its oldest town seal dates from 1281 and its town charter from 1308. In the Middle Ages, the Carinthian dukes of the Spanheim dynasty held court here, making St Veit a political centre. It remained Carinthia’s capital until 1518. Trade, crafts, iron mining around Hüttenberg and coin minting brought prosperity. Remains of the medieval fortifications still frame the old town, centred on the Hauptplatz with fountains, a plague column and burghers’ houses. The town hall stands out with its ornate Baroque façade and arcaded courtyard. Each year the traditional Wiesenmarkt brings St Veit to life, continuing a market story more than six centuries old."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Sankt Veit an der Glan – antigua capital de Carintia | Europe Explorer",
    "description": "Descubre Sankt Veit an der Glan, antigua capital de Carintia, su plaza histórica, el ayuntamiento barroco y la feria Wiesenmarkt.",
    "kicker": "Una antigua ciudad ducal con un centro histórico vivo",
    "lead": "Sankt Veit an der Glan conserva la memoria de la antigua capital de Carintia en su plaza principal, sus casas burguesas y su ayuntamiento barroco.",
    "support": "Explora el casco histórico, el ayuntamiento y otros lugares de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Sankt Veit en el mapa",
    "storyTitle": "Cuando la ciudad era el corazón de Carintia",
    "factLabel": "¿Sabías que…?",
    "fact": "Sankt Veit fue capital de Carintia hasta 1518; un documento de 1224 ya lo menciona como ciudad.",
    "imageAlt": "El ayuntamiento barroco en la Hauptplatz de Sankt Veit an der Glan.",
    "back": "Volver a Carintia",
    "story": "Sankt Veit an der Glan surgió en el cruce de antiguas rutas, en el corazón de Carintia. Un documento de 1224 lo menciona por primera vez como ciudad; el sello municipal más antiguo data de 1281 y el fuero urbano, de 1308. En la Edad Media, los duques carintios de la dinastía Spanheim establecieron aquí su corte. St. Veit fue centro político y capital de Carintia hasta 1518. El comercio, los oficios, la minería del hierro en Hüttenberg y la acuñación impulsaron su prosperidad. Restos de murallas rodean el casco antiguo, articulado en torno a la Hauptplatz, con fuentes, columna de la peste y casas burguesas. Destaca el ayuntamiento, con fachada barroca y patio porticado. Cada año el Wiesenmarkt tradicional anima la ciudad y mantiene viva una feria con más de seis siglos de historia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Sankt Veit an der Glan – ancienne capitale de Carinthie | Europe Explorer",
    "description": "Découvrez Sankt Veit an der Glan, ancienne capitale de Carinthie, sa place historique, son hôtel de ville baroque et le Wiesenmarkt.",
    "kicker": "Une ancienne ville ducale au centre historique animé",
    "lead": "Sankt Veit an der Glan conserve l’héritage de l’ancienne capitale de Carinthie autour de sa grande place et de son hôtel de ville baroque.",
    "support": "Explorez le centre historique, l’hôtel de ville et d’autres lieux de Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer Sankt Veit sur la carte",
    "storyTitle": "Quand la ville était au cœur de la Carinthie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Sankt Veit fut la capitale de la Carinthie jusqu’en 1518 ; un document de 1224 la mentionne déjà comme ville.",
    "imageAlt": "L’hôtel de ville baroque sur la Hauptplatz de Sankt Veit an der Glan.",
    "back": "Retour en Carinthie",
    "story": "Sankt Veit an der Glan s’est développé au croisement d’anciennes routes, au cœur de la Carinthie. Un document de 1224 le mentionne pour la première fois comme ville ; le plus ancien sceau municipal date de 1281 et la charte urbaine de 1308. Au Moyen Âge, les ducs de Carinthie de la dynastie des Spanheim y tenaient leur cour. St. Veit fut centre politique et capitale de la Carinthie jusqu’en 1518. Le commerce, l’artisanat, le fer de Hüttenberg et la monnaie contribuèrent à sa prospérité. Les vestiges médiévaux entourent la vieille ville, autour de la Hauptplatz, avec fontaines, colonne de la peste et maisons bourgeoises. L’hôtel de ville se distingue par sa façade baroque et sa cour à arcades. Chaque année, le Wiesenmarkt anime la ville et perpétue une foire vieille de six siècles."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Sankt Veit an der Glan – antica capitale della Carinzia | Europe Explorer",
    "description": "Scopri Sankt Veit an der Glan, antica capitale della Carinzia, la piazza storica, il municipio barocco e il Wiesenmarkt.",
    "kicker": "Un’antica città ducale dal centro storico vivace",
    "lead": "Sankt Veit an der Glan conserva il passato di antica capitale della Carinzia tra la grande Hauptplatz, le case borghesi e il municipio barocco.",
    "support": "Esplora il centro storico, il municipio e altri luoghi della Carinzia sulla mappa Europe Explorer.",
    "cta": "Esplora Sankt Veit sulla mappa",
    "storyTitle": "Quando la città era il cuore della Carinzia",
    "factLabel": "Lo sapevi?",
    "fact": "Sankt Veit fu capoluogo della Carinzia fino al 1518; un documento del 1224 la cita già come città.",
    "imageAlt": "Il municipio barocco sulla Hauptplatz di Sankt Veit an der Glan.",
    "back": "Torna in Carinzia",
    "story": "Sankt Veit an der Glan nacque all’incrocio di antiche vie, nel cuore della Carinzia. Un documento del 1224 cita per la prima volta il luogo come città; il più antico sigillo cittadino risale al 1281 e il privilegio urbano al 1308. Nel Medioevo i duchi di Carinzia della dinastia degli Spanheim tenevano qui la corte, facendo di St. Veit un centro politico. Fu capoluogo della Carinzia fino al 1518. Commercio, artigianato, ferro estratto a Hüttenberg e coniazione ne alimentarono la prosperità. Resti delle fortificazioni medievali incorniciano il centro storico, raccolto attorno alla Hauptplatz, con fontane, colonna della peste e case borghesi. Spicca il municipio, con facciata barocca e cortile porticato. Ogni anno il Wiesenmarkt anima la città e continua una fiera con sei secoli di storia."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Sankt Veit an der Glan – voormalige hoofdstad van Karinthië | Europe Explorer",
    "description": "Ontdek Sankt Veit an der Glan, de voormalige hoofdstad van Karinthië, met het historische plein, barokke stadhuis en de Wiesenmarkt.",
    "kicker": "Een voormalige hertogelijke stad met een levendige binnenstad",
    "lead": "Sankt Veit an der Glan bewaart het erfgoed van de vroegere Karinthische hoofdstad rond het ruime Hauptplatz en het barokke stadhuis.",
    "support": "Verken de historische binnenstad, het stadhuis en andere plekken in Karinthië op de Europe Explorer-kaart.",
    "cta": "Ontdek Sankt Veit op de kaart",
    "storyTitle": "Toen deze stad het hart van Karinthië was",
    "factLabel": "Wist je dat?",
    "fact": "Sankt Veit was tot 1518 de hoofdstad van Karinthië; een oorkonde uit 1224 noemt de plaats al een stad.",
    "imageAlt": "Het barokke stadhuis aan het Hauptplatz in Sankt Veit an der Glan.",
    "back": "Terug naar Karinthië",
    "story": "Sankt Veit an der Glan ontstond op een kruispunt van oude routes in het hart van Karinthië. Een oorkonde uit 1224 noemt de plaats voor het eerst als stad; het oudste stadszegel dateert uit 1281 en het stadsrecht uit 1308. In de middeleeuwen hielden de Karinthische hertogen uit het geslacht Spanheim hier hof. St. Veit werd een politiek centrum en was tot 1518 de hoofdstad van Karinthië. Handel, ambachten, ijzerwinning rond Hüttenberg en het slaan van munten brachten welvaart. Resten van de middeleeuwse verdedigingswerken omlijsten de oude stad, met het brede Hauptplatz, fonteinen, een pestzuil en burgerhuizen. Het stadhuis valt op door zijn barokke gevel en arcadenhof. Ieder jaar brengt de traditionele Wiesenmarkt de stad tot leven. De marktgeschiedenis gaat meer dan zes eeuwen terug."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Sankt Veit an der Glan</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Sankt Veit an der Glan',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.6239717, longitude: 14.3082186 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Sankt Veit an der Glan', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Sankt Veit an der Glan</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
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
