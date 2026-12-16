import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/aschach-an-der-donau'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-aschach-an-der-donau'
const CENTER = { lat: '48.3678', lon: '14.0258', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Aschach-04-2006-gje.jpg/1280px-Aschach-04-2006-gje.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Aschach-04-2006-gje.jpg",
  "author": "Gerd Eichmann",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Aschach an der Donau – historický trh na břehu Dunaje | Europe Explorer",
    "description": "Objevte Aschach an der Donau v Horním Rakousku: historické měšťanské domy, nábřeží, tradici stavby lodí a rybolovu.",
    "kicker": "Historický dunajský trh s barevnými měšťanskými domy",
    "lead": "Aschach vyrostl na břehu Dunaje v místo, kde se po staletí potkával obchod s vínem, stavba lodí a život říčního přístavu.",
    "support": "Prozkoumejte historické centrum, nábřeží i další místa v okolí Aschachu na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Aschach na mapě",
    "storyTitle": "Městečko, jehož příběh psal Dunaj",
    "factLabel": "Věděli jste?",
    "fact": "Aschach je písemně doložen už roku 777; listina tehdy zmiňuje dva zdejší vinohrady.",
    "imageAlt": "Pohled na Aschach an der Donau v Horním Rakousku",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Aschach leží tam, kde se úzké údolí horního Dunaje otevírá do úrodné Eferdingské pánve. Řeka tu nebyla jen kulisou: po staletí přinášela obchod, práci i bohatství. První písemná zmínka pochází z roku 777 a připomíná vinice, které tehdy patřily ke zdejší krajině. Ve středověku se z osady stal významný trh a jeho otevřené náměstí obrácené k řece sloužilo také jako přístaviště. Barevné měšťanské domy s gotickými, renesančními a barokními detaily dodnes vyprávějí o prosperitě obchodníků, vinařů a lodníků. Aschach proslul stavbou dřevěných lodí i rybolovem; tuto tradici přibližuje Schopper- und Fischermuseum. Historické centrum, nábřeží a zámek Harrachů tak společně ukazují, jak hluboce se život městečka spojil s Dunajem."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Aschach an der Donau – historischer Donaumarkt und Schiffertradition | Europe Explorer",
    "description": "Entdecken Sie Aschach in Oberösterreich: farbenfrohe Bürgerhäuser, Donauufer, Schiffbau und Fischereigeschichte.",
    "kicker": "Ein historischer Donaumarkt zwischen Bürgerhäusern und Flussufer",
    "lead": "Aschach verbindet ein farbenfrohes historisches Ortsbild mit der langen Geschichte von Weinhandel, Schiffbau und Fischerei an der Donau.",
    "support": "Entdecken Sie den historischen Ortskern, die Uferpromenade und die Umgebung von Aschach auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Aschach auf der Karte entdecken",
    "storyTitle": "Ein Markt, dessen Geschichte der Fluss prägte",
    "factLabel": "Schon gewusst?",
    "fact": "Aschach wurde 777 erstmals urkundlich erwähnt; die Urkunde nennt zwei Weinberge.",
    "imageAlt": "Blick auf Aschach an der Donau in Oberösterreich",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Aschach liegt dort, wo sich das enge Tal der oberen Donau zum fruchtbaren Eferdinger Becken öffnet. Der Fluss brachte über Jahrhunderte Handel, Arbeit und Wohlstand. Die erste urkundliche Erwähnung stammt aus dem Jahr 777 und berichtet von Weingärten. Im Mittelalter entwickelte sich der Ort zu einem bedeutenden Markt; sein zur Donau hin offener Platz diente zugleich als Schiffsanlegestelle. Farbenfrohe Bürgerhäuser mit gotischen, Renaissance- und barocken Details erzählen vom Wohlstand der Händler, Winzer und Schiffer. Aschach war für den Bau hölzerner Schiffe und die Fischerei bekannt. Das Schopper- und Fischermuseum bewahrt diese Handwerkstraditionen. Ortskern, Uferpromenade und das ehemalige Schloss der Harrach zeigen, wie eng der Markt mit der Donau verbunden war."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Aschach an der Donau – a historic market on the Danube | Europe Explorer",
    "description": "Discover Aschach in Upper Austria: colourful historic houses, a riverside promenade and a heritage of boatbuilding and fishing.",
    "kicker": "A historic Danube market shaped by river trade",
    "lead": "Aschach grew beside the Danube as a market town where wine trading, boatbuilding and river life shaped its character for centuries.",
    "support": "Explore Aschach’s historic centre, riverside promenade and surrounding places on the interactive Europe Explorer map.",
    "cta": "Explore Aschach on the map",
    "storyTitle": "A market town shaped by the Danube",
    "factLabel": "Did you know?",
    "fact": "Aschach is first documented in 777, in a record that mentions two local vineyards.",
    "imageAlt": "View of Aschach an der Donau in Upper Austria",
    "back": "Back to the Upper Austria guide",
    "story": "Aschach stands where the upper Danube valley opens into the fertile Eferding Basin. For centuries, the river brought trade, work and prosperity. The settlement is first recorded in 777, in a document referring to local vineyards. By the Middle Ages, Aschach had become an important market, and its square facing the river also served as a landing place for boats. Colourful merchants’ houses, with Gothic, Renaissance and Baroque details, still reflect the wealth of traders, wine growers and boatmen. The town was known for building wooden vessels and for fishing; the Schopper and Fishing Museum preserves these crafts. The historic centre, the Danube promenade and the former Harrach residence reveal how closely the market town’s identity grew around the river."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Aschach an der Donau – mercado histórico a orillas del Danubio | Europe Explorer",
    "description": "Descubre Aschach en Alta Austria: casas históricas de colores, paseo fluvial y tradición de construcción naval y pesca.",
    "kicker": "Un mercado histórico ligado al comercio del Danubio",
    "lead": "Aschach creció junto al Danubio como mercado donde el vino, la construcción naval y la vida fluvial marcaron su historia.",
    "support": "Explora el casco histórico, el paseo junto al río y los alrededores de Aschach en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Aschach en el mapa",
    "storyTitle": "Un mercado cuya historia escribió el río",
    "factLabel": "¿Sabías que…?",
    "fact": "Aschach aparece por primera vez en un documento de 777, que menciona dos viñedos locales.",
    "imageAlt": "Vista de Aschach an der Donau en Alta Austria",
    "back": "Volver a la guía de Alta Austria",
    "story": "Aschach se encuentra donde el valle del alto Danubio se abre a la fértil cuenca de Eferding. Durante siglos, el río aportó comercio, trabajo y prosperidad. La primera mención documental data del año 777 y alude a los viñedos de la zona. En la Edad Media, Aschach se convirtió en un mercado importante; su plaza abierta hacia el Danubio servía también como embarcadero. Las coloridas casas burguesas, con detalles góticos, renacentistas y barrocos, recuerdan la riqueza de comerciantes, viticultores y barqueros. La localidad destacó por la construcción de embarcaciones de madera y la pesca, oficios que hoy explica el Museo de Constructores de Barcos y Pesca. El casco histórico, el paseo fluvial y el antiguo palacio de los Harrach muestran cómo la vida del mercado estuvo unida al Danubio."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Aschach an der Donau – un marché historique au bord du Danube | Europe Explorer",
    "description": "Découvrez Aschach en Haute-Autriche : maisons anciennes colorées, promenade fluviale et traditions de construction navale et de pêche.",
    "kicker": "Un ancien marché danubien façonné par le commerce fluvial",
    "lead": "Aschach s’est développé au bord du Danube, où le commerce du vin, la construction navale et la vie fluviale ont façonné la ville.",
    "support": "Explorez le centre historique, la promenade du Danube et les environs d’Aschach sur la carte interactive Europe Explorer.",
    "cta": "Explorer Aschach sur la carte",
    "storyTitle": "Un bourg dont le fleuve a façonné l’histoire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Aschach est mentionné pour la première fois en 777, dans un acte évoquant deux vignobles locaux.",
    "imageAlt": "Vue d’Aschach an der Donau en Haute-Autriche",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Aschach se trouve là où la vallée du haut Danube s’ouvre sur le fertile bassin d’Eferding. Pendant des siècles, le fleuve a apporté commerce, travail et prospérité. La première mention écrite date de 777 et évoque les vignobles locaux. Au Moyen Âge, Aschach devint un marché important ; sa place ouverte vers le Danube servait aussi de débarcadère. Les maisons bourgeoises colorées, ornées de détails gothiques, Renaissance et baroques, témoignent de la richesse des marchands, des vignerons et des bateliers. La localité était réputée pour la construction de bateaux en bois et la pêche, traditions présentées au musée Schopper et de la pêche. Le centre historique, la promenade fluviale et l’ancien château des Harrach racontent combien la vie du bourg s’est construite autour du Danube."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Aschach an der Donau – antico mercato sulle rive del Danubio | Europe Explorer",
    "description": "Scopri Aschach in Alta Austria: case storiche colorate, passeggiata sul fiume e tradizioni di cantieristica e pesca.",
    "kicker": "Un antico mercato danubiano plasmato dal commercio fluviale",
    "lead": "Aschach è cresciuta sulle rive del Danubio, dove per secoli commercio del vino, costruzione di barche e vita fluviale si sono intrecciati.",
    "support": "Esplora il centro storico, il lungofiume e i dintorni di Aschach sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Aschach sulla mappa",
    "storyTitle": "Un borgo la cui storia segue il corso del Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "Aschach è documentata per la prima volta nel 777, in un atto che cita due vigneti locali.",
    "imageAlt": "Veduta di Aschach an der Donau in Alta Austria",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Aschach sorge dove la valle dell’alto Danubio si apre nel fertile bacino di Eferding. Per secoli il fiume ha portato commercio, lavoro e prosperità. La prima menzione documentaria risale al 777 e ricorda i vigneti della zona. Nel Medioevo Aschach divenne un mercato importante e la piazza aperta verso il Danubio serviva anche da approdo. Le case borghesi dai colori vivaci, con dettagli gotici, rinascimentali e barocchi, testimoniano la ricchezza di mercanti, viticoltori e barcaioli. Il paese era noto per la costruzione di barche in legno e per la pesca; il Museo dei costruttori navali e della pesca conserva questa memoria. Il centro storico, il lungofiume e l’antico castello degli Harrach raccontano quanto la vita del borgo fosse legata al Danubio."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Aschach an der Donau – historische markt aan de Donau | Europe Explorer",
    "description": "Ontdek Aschach in Opper-Oostenrijk: kleurrijke historische huizen, een promenade langs de rivier en tradities van scheepsbouw en visserij.",
    "kicker": "Een historische Donau-markt gevormd door de rivierhandel",
    "lead": "Aschach groeide aan de Donau uit tot een marktstad waar wijnhandel, scheepsbouw en het leven op de rivier eeuwenlang samenkwamen.",
    "support": "Verken de historische kern, de promenade en de omgeving van Aschach op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Aschach op de kaart",
    "storyTitle": "Een marktstad gevormd door de Donau",
    "factLabel": "Wist je dat?",
    "fact": "Aschach wordt voor het eerst vermeld in 777, in een oorkonde over twee plaatselijke wijngaarden.",
    "imageAlt": "Uitzicht op Aschach an der Donau in Opper-Oostenrijk",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Aschach ligt waar het dal van de bovenloop van de Donau overgaat in het vruchtbare Eferdinger Bekken. De rivier bracht eeuwenlang handel, werk en welvaart. De eerste schriftelijke vermelding dateert uit 777 en verwijst naar wijngaarden. In de middeleeuwen groeide Aschach uit tot een belangrijke marktplaats; het plein dat naar de Donau opent, diende ook als aanlegplaats. Kleurrijke burgerhuizen met gotische, renaissance- en barokke details herinneren aan de rijkdom van kooplieden, wijnbouwers en schippers. Het stadje stond bekend om de bouw van houten schepen en de visserij. Het Schopper- en Visserijmuseum bewaart de verhalen en ambachten van dit rivierverleden. De historische kern, de promenade en het voormalige kasteel van Harrach tonen hoe sterk Aschach met de Donau verbonden is."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Aschach an der Donau</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Aschach an der Donau',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.3678, longitude: 14.0258 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Aschach an der Donau', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Aschach an der Donau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
