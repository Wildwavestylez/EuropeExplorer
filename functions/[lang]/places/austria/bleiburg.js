import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bleiburg'
const DESTINATION_ID = 'at-bleiburg'
const CENTER = { lat: '46.589648', lon: '14.798373', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Bleiburg_Hauptplatz_01.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bleiburg_Hauptplatz_01.jpg",
  "author": "Johann Jaritz",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 3872,
  "height": 2592
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Korutany",
    "title": "Bleiburg – pohraniční město německé a slovinské kultury | Europe Explorer",
    "description": "Poznejte Bleiburg v Korutanech: historické náměstí, morový sloup, Werner Berg Museum a tradici slavného Wiesenmarktu.",
    "kicker": "Město dvou jazyků na jižním okraji Korutan",
    "lead": "Bleiburg, slovinsky Pliberk, spojuje pohraniční historii, německou a slovinskou kulturní tradici a živou uměleckou scénu. Jeho hlavní náměstí vypráví příběh města, jehož kořeny sahají do středověku.",
    "support": "Prozkoumejte historické centrum, Werner Berg Museum i další místa jižních Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bleiburg na mapě",
    "storyTitle": "Město, kde se potkávají dva kulturní světy",
    "story": "Bleiburg, slovinsky Pliberk, leží v jižních Korutanech u hranice se Slovinskem. Němčina a slovinština tu po staletí utvářejí společný kulturní prostor. První písemná zmínka pochází z roku 1228; městská práva získalo sídlo kolem roku 1325 a znovu potvrzena byla roku 1370. K nejvýraznějším tradicím patří Wiesenmarkt, každoroční trh s privilegiem doloženým roku 1393. Barokní morový sloup na hlavním náměstí připomíná epidemii z roku 1715; vztyčen byl roku 1724. Město pak těžce poškodil požár roku 1739. Kulturní život dnes reprezentuje Werner Berg Museum, otevřené roku 1968 a věnované malíři, který zachycoval krajinu a obyvatele jižních Korutan. Na náměstí stojí také Freyungsbrunnen od Kiki Kogelnik. Bleiburg spojuje pohraniční dějiny, tradice a umění.",
    "factLabel": "Věděli jste?",
    "fact": "Bleiburg získal roku 1393 právo pořádat Wiesenmarkt. Tradice každoročního trhu pokračuje dodnes.",
    "imageAlt": "Hlavní náměstí v Bleiburgu s historickými domy a centrální kašnou.",
    "back": "Zpět do Korutan"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Kärnten",
    "title": "Bleiburg/Pliberk – Kulturstadt im zweisprachigen Südkärnten | Europe Explorer",
    "description": "Entdecken Sie Bleiburg/Pliberk mit historischem Hauptplatz, Pestsäule, Werner Berg Museum und dem traditionsreichen Wiesenmarkt.",
    "kicker": "Eine Kulturstadt zwischen zwei Sprachen",
    "lead": "Bleiburg/Pliberk verbindet die Geschichte des Grenzlands mit deutsch-slowenischer Kultur und einer lebendigen Kunstszene. Der historische Hauptplatz erzählt von einer Stadt mit mittelalterlichen Wurzeln.",
    "support": "Entdecken Sie den Hauptplatz, das Werner Berg Museum und weitere Ziele in Südkärnten auf der Europe-Explorer-Karte.",
    "cta": "Bleiburg auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen zwei Kulturwelten",
    "story": "Bleiburg, slowenisch Pliberk, liegt in Südkärnten nahe der Grenze zu Slowenien. Das Zusammenleben von deutscher und slowenischer Sprache prägt die kulturelle Identität bis heute. Erstmals erwähnt wurde Bleiburg 1228; um 1325 erhielt der Ort Stadtrang, 1370 wurden die Stadtrechte erneuert. Zu den wichtigsten Traditionen zählt der Wiesenmarkt, dessen Marktrecht auf 1393 zurückgeht. Die barocke Pestsäule am Hauptplatz erinnert an die Epidemie von 1715 und wurde 1724 errichtet. Heute prägt das 1968 eröffnete Werner Berg Museum das kulturelle Profil. Es bewahrt das Werk des Malers, der Landschaft und Menschen Unterkärntens festhielt. Auf dem Hauptplatz setzt der Freyungsbrunnen von Kiki Kogelnik einen modernen Akzent. Bleiburg verbindet Grenzgeschichte, Bräuche und Kunst.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Marktrecht für den Bleiburger Wiesenmarkt wurde 1393 verliehen. Die jährliche Tradition besteht bis heute.",
    "imageAlt": "Der Hauptplatz von Bleiburg mit historischen Häusern und dem zentralen Brunnen.",
    "back": "Zurück nach Kärnten"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Carinthia",
    "title": "Bleiburg/Pliberk – a cultural town on Carinthia’s Slovenian border | Europe Explorer",
    "description": "Discover Bleiburg/Pliberk, its historic square, Baroque plague column, Werner Berg Museum and the long-running Wiesenmarkt fair.",
    "kicker": "A border town shaped by two languages",
    "lead": "Bleiburg/Pliberk brings together borderland history, German-Slovene culture and a distinctive artistic life. Its historic square tells the story of a town whose roots reach back to the Middle Ages.",
    "support": "Explore the historic centre, Werner Berg Museum and other places in southern Carinthia on the Europe Explorer map.",
    "cta": "Explore Bleiburg on the map",
    "storyTitle": "A town between two cultural worlds",
    "story": "Bleiburg, known in Slovene as Pliberk, lies in southern Carinthia near the Slovenian border. The coexistence of German and Slovene speakers remains central to its cultural identity. First recorded in 1228, Bleiburg became a town around 1325 and received renewed town rights in 1370. Its best-known tradition is the Wiesenmarkt, an annual fair with a market privilege dating to 1393. A Baroque plague column on the main square recalls the epidemic of 1715; it was erected in 1724. Today, the cultural scene is closely associated with the Werner Berg Museum, founded in 1968 and devoted to the painter who captured southern Carinthia’s landscapes and people. The square also features the Freyung Fountain by artist Kiki Kogelnik. Bleiburg brings together borderland history, traditions and art.",
    "factLabel": "Did you know?",
    "fact": "Bleiburg received the privilege to hold the Wiesenmarkt fair in 1393. The annual tradition continues today.",
    "imageAlt": "Bleiburg’s main square, lined with historic buildings and centred on its fountain.",
    "back": "Back to Carinthia"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Carintia",
    "title": "Bleiburg/Pliberk – cultura e historia en la frontera de Carintia | Europe Explorer",
    "description": "Descubre Bleiburg/Pliberk: su plaza histórica, la columna de la peste, el Werner Berg Museum y la feria tradicional Wiesenmarkt.",
    "kicker": "Una ciudad fronteriza entre dos lenguas",
    "lead": "Bleiburg/Pliberk reúne historia fronteriza, cultura germano-eslovena y una escena artística singular. Su plaza histórica cuenta la historia de una localidad con raíces medievales.",
    "support": "Explora el centro histórico, el Werner Berg Museum y otros lugares del sur de Carintia en el mapa de Europe Explorer.",
    "cta": "Explorar Bleiburg en el mapa",
    "storyTitle": "Una ciudad entre dos mundos culturales",
    "story": "Bleiburg, llamada Pliberk en esloveno, se encuentra en el sur de Carintia, cerca de la frontera con Eslovenia. La convivencia del alemán y el esloveno sigue definiendo la identidad local. La primera mención escrita data de 1228; hacia 1325 obtuvo el rango de ciudad y en 1370 recibió nuevos derechos municipales. Una tradición destacada es el Wiesenmarkt, feria anual cuyo privilegio se remonta a 1393. En la plaza principal, una columna barroca levantada en 1724 recuerda la peste de 1715. Hoy, la vida cultural está ligada al Werner Berg Museum, inaugurado en 1968 y dedicado al pintor que retrató los paisajes y habitantes de la Baja Carintia. En la plaza destaca también la fuente Freyung, obra de Kiki Kogelnik. Bleiburg reúne historia fronteriza, tradiciones y arte.",
    "factLabel": "¿Sabías que…?",
    "fact": "Bleiburg recibió en 1393 el privilegio para celebrar el Wiesenmarkt. La feria anual sigue siendo una tradición viva.",
    "imageAlt": "La plaza principal de Bleiburg, rodeada de edificios históricos y con una fuente en el centro.",
    "back": "Volver a Carintia"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Carinthie",
    "title": "Bleiburg/Pliberk – ville culturelle à la frontière slovène | Europe Explorer",
    "description": "Découvrez Bleiburg/Pliberk, sa place historique, sa colonne de peste, le Werner Berg Museum et la foire traditionnelle du Wiesenmarkt.",
    "kicker": "Une ville frontalière entre deux langues",
    "lead": "Bleiburg/Pliberk associe histoire frontalière, culture germano-slovène et vie artistique singulière. Sa place historique raconte une ville dont les origines remontent au Moyen Âge.",
    "support": "Explorez le centre historique, le Werner Berg Museum et d’autres lieux du sud de la Carinthie sur la carte Europe Explorer.",
    "cta": "Découvrir Bleiburg sur la carte",
    "storyTitle": "Une ville entre deux mondes culturels",
    "story": "Bleiburg, appelée Pliberk en slovène, se situe dans le sud de la Carinthie, près de la frontière slovène. La coexistence de l’allemand et du slovène façonne encore l’identité locale. La première mention écrite date de 1228 ; la localité devient une ville vers 1325 et reçoit de nouveaux droits municipaux en 1370. Le Wiesenmarkt, grande foire annuelle, compte parmi ses traditions majeures : son privilège remonte à 1393. Sur la place principale, une colonne baroque érigée en 1724 rappelle l’épidémie de peste de 1715. Un incendie détruisit une grande partie de la ville en 1739. Aujourd’hui, la vie culturelle est liée au Werner Berg Museum, ouvert en 1968 et consacré au peintre des paysages et des habitants de Basse-Carinthie. Bleiburg associe histoire frontalière, traditions et art.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bleiburg obtint en 1393 le droit d’organiser le Wiesenmarkt. Cette foire annuelle demeure une tradition vivante.",
    "imageAlt": "La place principale de Bleiburg, bordée de maisons historiques et animée par une fontaine.",
    "back": "Retour en Carinthie"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Carinzia",
    "title": "Bleiburg/Pliberk – città culturale al confine sloveno | Europe Explorer",
    "description": "Scopri Bleiburg/Pliberk, la piazza storica, la colonna della peste, il Werner Berg Museum e la tradizionale fiera Wiesenmarkt.",
    "kicker": "Una città di confine tra due lingue",
    "lead": "Bleiburg/Pliberk unisce storia di confine, cultura tedesco-slovena e una vivace identità artistica. La piazza storica racconta una città dalle radici medievali.",
    "support": "Esplora il centro storico, il Werner Berg Museum e altri luoghi della Carinzia meridionale sulla mappa Europe Explorer.",
    "cta": "Esplora Bleiburg sulla mappa",
    "storyTitle": "Una città tra due mondi culturali",
    "story": "Bleiburg, chiamata Pliberk in sloveno, si trova nella Carinzia meridionale, vicino al confine con la Slovenia. La convivenza tra tedesco e sloveno definisce ancora l’identità culturale locale. La prima menzione scritta risale al 1228; intorno al 1325 il centro ottenne lo status di città e nel 1370 nuovi diritti municipali. Una tradizione importante è il Wiesenmarkt, fiera annuale con privilegio risalente al 1393. Sulla piazza principale, una colonna barocca eretta nel 1724 ricorda la peste del 1715. Oggi la vita culturale è legata al Werner Berg Museum, fondato nel 1968 e dedicato al pittore che ritrasse paesaggi e abitanti della Bassa Carinzia. Sulla piazza si trova anche la fontana Freyung, opera di Kiki Kogelnik. Bleiburg unisce storia di confine, tradizioni e arte.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1393 Bleiburg ottenne il privilegio di tenere il Wiesenmarkt. La fiera annuale continua ancora oggi.",
    "imageAlt": "La piazza principale di Bleiburg, con edifici storici e una fontana al centro.",
    "back": "Torna in Carinzia"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Karinthië",
    "title": "Bleiburg/Pliberk – cultuurstad aan de Sloveense grens | Europe Explorer",
    "description": "Ontdek Bleiburg/Pliberk met het historische plein, de pestzuil, het Werner Berg Museum en de traditionele Wiesenmarkt.",
    "kicker": "Een grensstad gevormd door twee talen",
    "lead": "Bleiburg/Pliberk verbindt grensgeschiedenis, Duits-Sloveense cultuur en een levendig kunstleven. Het historische plein vertelt het verhaal van een plaats met middeleeuwse wortels.",
    "support": "Verken het historische centrum, het Werner Berg Museum en andere plekken in Zuid-Karinthië op de kaart van Europe Explorer.",
    "cta": "Ontdek Bleiburg op de kaart",
    "storyTitle": "Een stad tussen twee culturele werelden",
    "story": "Bleiburg, in het Sloveens Pliberk, ligt in Zuid-Karinthië, vlak bij de grens met Slovenië. Het samenleven van Duitstaligen en Slovenen bepaalt nog altijd de culturele identiteit. Bleiburg werd voor het eerst vermeld in 1228, kreeg rond 1325 stadsrechten en ontving in 1370 vernieuwde rechten. Een belangrijke traditie is de Wiesenmarkt, een jaarmarkt met een privilege uit 1393. Op het centrale plein herinnert een barokke pestzuil uit 1724 aan de pestepidemie van 1715. Het culturele leven is tegenwoordig verbonden met het Werner Berg Museum, geopend in 1968 en gewijd aan de schilder die het landschap en de inwoners van Zuid-Karinthië vastlegde. Op het plein staat ook de Freyung-fontein van Kiki Kogelnik. Bleiburg verbindt grensgeschiedenis, tradities en kunst.",
    "factLabel": "Wist je dat?",
    "fact": "Bleiburg kreeg in 1393 het privilege om de Wiesenmarkt te organiseren. De jaarlijkse traditie bestaat nog altijd.",
    "imageAlt": "Het centrale plein van Bleiburg, met historische gevels en een fontein in het midden.",
    "back": "Terug naar Karinthië"
  }
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bleiburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bleiburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.589648, longitude: 14.798373 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bleiburg', item: canonical }
    ]}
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bleiburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
