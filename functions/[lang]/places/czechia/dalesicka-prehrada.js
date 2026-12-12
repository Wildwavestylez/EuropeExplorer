import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/dalesicka-prehrada'
const DESTINATION_ID = 'cz-dalesicka-prehrada'
const CENTER = { lat: '49.164569444444', lon: '16.082497222222', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dale%C5%A1ice_Reservoir.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Dale%C5%A1ice_Reservoir.jpg',
  author: 'Julian Nyča',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Dalešická přehrada",
    "title": "Dalešická přehrada – hluboké jezero, skalní zátoky a energie Jihlavy | Europe Explorer",
    "description": "Objevte Dalešickou přehradu na Vysočině: hlubokou nádrž na Jihlavě, vyhlídky, výletní loď i příběh přečerpávací elektrárny.",
    "kicker": "Zatopené údolí, kde se potkává technika s divokou krajinou",
    "lead": "Dlouhé jezero sevřené lesnatými svahy a skalami vzniklo při stavbě vodního díla Dalešice. Dnes spojuje technickou zajímavost, lodní výlety i klidné zátoky Vysočiny.",
    "support": "Mapa Europe Exploreru vám ukáže nádrž v širším kontextu, její břehy, okolní obce i výletní místa.",
    "cta": "Prozkoumat přehradu na mapě",
    "storyTitle": "Údolí Jihlavy proměněné ve vodní krajinu",
    "factLabel": "Věděli jste?",
    "fact": "Dalešická nádrž dosahuje v nejhlubších místech 85,5 metru a její hráz u Kramolína je dlouhá 300 metrů.",
    "imageAlt": "Letecký pohled na vodní hladinu Dalešické přehrady a její zalesněné břehy",
    "back": "Zpět na Vysočinu",
    "story": "Dalešická přehrada vznikla na řece Jihlavě v souvislosti s výstavbou Jaderné elektrárny Dukovany. Vodní dílo se budovalo v letech 1970 až 1978 a jeho hlavní nádrž dnes patří k nejhlubším v Česku: v některých místech dosahuje hloubka 85,5 metru. Sypaná hráz u Kramolína měří na koruně 300 metrů a zadržuje vodu, která slouží energetice, průmyslu i regulaci průtoku Jihlavy. Součástí soustavy je také vyrovnávací nádrž Mohelno a přečerpávací elektrárna, která pomáhá pokrývat špičky spotřeby elektřiny. Zatopené údolí se proměnilo v dlouhé jezero sevřené zalesněnými svahy, skalami a zátokami. Na hladinu vyplouvá výletní loď, břehy lákají k rybaření, koupání i cyklovýletům. Wilsonova skála, zříceniny Kozlova a Holoubka připomínají, že podél řeky vedla starší krajina s vlastními příběhy."
  },
  "de": {
    "locale": "de_DE",
    "name": "Dalešice-Stausee",
    "title": "Dalešice-Stausee – tiefer See und Pumpspeicherkraftwerk | Europe Explorer",
    "description": "Entdecken Sie den Dalešice-Stausee in Vysočina: tiefe Buchten, bewaldete Ufer, Ausflugsschiffe und ein bedeutendes Pumpspeicherkraftwerk.",
    "kicker": "Ein überflutetes Tal zwischen Technik und Natur",
    "lead": "Ein langgestreckter See zwischen bewaldeten Hängen und Felsen entstand mit dem Wasserbauwerk Dalešice. Heute verbindet er Technikgeschichte, Schifffahrt und stille Buchten der Vysočina.",
    "support": "Die Europe-Explorer-Karte zeigt den Stausee, seine Ufer, die umliegenden Orte und Ausflugsziele im Zusammenhang.",
    "cta": "Stausee auf der Karte entdecken",
    "storyTitle": "Wie das Jihlava-Tal zur Wasserlandschaft wurde",
    "factLabel": "Schon gewusst?",
    "fact": "Der Dalešice-Stausee ist stellenweise 85,5 Meter tief; die Dammkrone bei Kramolín ist 300 Meter lang.",
    "imageAlt": "Luftaufnahme des Dalešice-Stausees mit bewaldeten Ufern",
    "back": "Zurück zur Vysočina",
    "story": "Der Dalešice-Stausee entstand an der Jihlava im Zusammenhang mit dem Bau des Kernkraftwerks Dukovany. Das Wasserbauwerk wurde 1970 bis 1978 errichtet; der Hauptsee gehört heute zu den tiefsten Tschechiens und erreicht stellenweise 85,5 Meter. Der geschüttete Damm bei Kramolín ist an der Krone 300 Meter lang. Das gespeicherte Wasser dient der Energieversorgung, der Industrie und dem Ausgleich des Flussabflusses. Zum System gehören auch das Ausgleichsbecken Mohelno und das Pumpspeicherkraftwerk Dalešice, das Strom für Zeiten hoher Nachfrage bereitstellt. Das überflutete Flusstal verwandelte sich in einen langgestreckten See zwischen bewaldeten Hängen, Felsen und Buchten. Ein Ausflugsschiff fährt über das Wasser; die Ufer laden zum Angeln, Baden und Radfahren ein."
  },
  "en": {
    "locale": "en_US",
    "name": "Dalešice Reservoir",
    "title": "Dalešice Reservoir – deep water, wooded coves and energy | Europe Explorer",
    "description": "Discover Dalešice Reservoir in the Vysočina Highlands, with deep water, wooded shores, boat trips and a major pumped-storage power station.",
    "kicker": "A flooded river valley where engineering meets wild scenery",
    "lead": "A winding lake framed by wooded slopes and rocky coves was created by the Dalešice waterworks. Today it brings together engineering heritage, boat trips and quiet corners of the Vysočina.",
    "support": "The Europe Explorer map places the reservoir, its shores, nearby villages and visitor spots in their wider setting.",
    "cta": "Explore the reservoir on the map",
    "storyTitle": "The Jihlava valley transformed into a lake",
    "factLabel": "Did you know?",
    "fact": "Dalešice Reservoir reaches 85.5 metres at its deepest point, and the dam crest near Kramolín is 300 metres long.",
    "imageAlt": "Aerial view of Dalešice Reservoir and its wooded shoreline",
    "back": "Back to the Vysočina Region",
    "story": "The Dalešice Reservoir was created on the Jihlava River as part of the development of the Dukovany nuclear power station. The waterworks were built between 1970 and 1978, and the main reservoir is now among the deepest in Czechia, reaching 85.5 metres in places. The rockfill dam near Kramolín is 300 metres long along its crest. Stored water supports energy production, industrial supply and the regulation of river flow. The scheme also includes the Mohelno balancing reservoir and the Dalešice pumped-storage power station, which helps meet peaks in electricity demand. The flooded valley has become a long, winding lake enclosed by wooded slopes, rocky outcrops and quiet coves. An excursion boat crosses the water, while the shores attract anglers, swimmers, cyclists and campers."
  },
  "es": {
    "locale": "es_ES",
    "name": "Embalse de Dalešice",
    "title": "Embalse de Dalešice – aguas profundas y paisaje boscoso | Europe Explorer",
    "description": "Descubre el embalse de Dalešice en Vysočina: calas profundas, orillas boscosas, excursiones en barco y una central hidroeléctrica reversible.",
    "kicker": "Un valle inundado donde la ingeniería se une a la naturaleza",
    "lead": "El embalse de Dalešice convirtió el valle del Jihlava en un lago sinuoso entre bosques, rocas y pequeñas bahías. Hoy combina patrimonio técnico, navegación y rincones tranquilos.",
    "support": "El mapa de Europe Explorer sitúa el embalse, sus orillas, los pueblos cercanos y los lugares para visitar.",
    "cta": "Explorar el embalse en el mapa",
    "storyTitle": "El valle del Jihlava convertido en paisaje acuático",
    "factLabel": "¿Sabías que…?",
    "fact": "El embalse alcanza 85,5 metros de profundidad y la coronación de la presa cerca de Kramolín mide 300 metros.",
    "imageAlt": "Vista aérea del embalse de Dalešice y sus orillas boscosas",
    "back": "Volver a la región de Vysočina",
    "story": "El embalse de Dalešice se creó en el río Jihlava durante la construcción de la central nuclear de Dukovany. Las obras se desarrollaron entre 1970 y 1978. Hoy, el embalse principal se encuentra entre los más profundos de Chequia y alcanza en algunos puntos los 85,5 metros. La presa de escollera, cerca de Kramolín, tiene 300 metros de longitud en su coronación. El agua almacenada sirve para producir energía, abastecer a la industria y regular el caudal del río. El sistema incluye también el embalse de compensación de Mohelno y la central de bombeo de Dalešice, que ayuda a cubrir los momentos de mayor demanda eléctrica. El valle inundado se transformó en un lago alargado y sinuoso, rodeado de laderas boscosas, rocas y pequeñas bahías."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Réservoir de Dalešice",
    "title": "Réservoir de Dalešice – eaux profondes et rives boisées | Europe Explorer",
    "description": "Découvrez le réservoir de Dalešice en Vysočina : criques profondes, rives boisées, bateau d’excursion et centrale de pompage-turbinage.",
    "kicker": "Une vallée noyée entre prouesse technique et nature",
    "lead": "Le réservoir de Dalešice a transformé la vallée de la Jihlava en un lac sinueux bordé de forêts, de rochers et de criques. Il associe aujourd’hui patrimoine technique, navigation et nature.",
    "support": "La carte Europe Explorer situe le réservoir, ses rives, les villages voisins et les lieux de visite.",
    "cta": "Explorer le réservoir sur la carte",
    "storyTitle": "La vallée de la Jihlava devenue paysage lacustre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le réservoir atteint 85,5 mètres de profondeur et la crête du barrage près de Kramolín mesure 300 mètres.",
    "imageAlt": "Vue aérienne du réservoir de Dalešice et de ses rives boisées",
    "back": "Retour à la région de Vysočina",
    "story": "Le réservoir de Dalešice a été créé sur la Jihlava dans le cadre de la construction de la centrale nucléaire de Dukovany. L’aménagement a été réalisé entre 1970 et 1978. Le bassin principal compte parmi les plus profonds de Tchéquie, avec 85,5 mètres par endroits. Le barrage en enrochement près de Kramolín mesure 300 mètres au niveau de sa crête. L’eau stockée contribue à la production d’électricité, à l’approvisionnement industriel et à la régulation du débit de la Jihlava. L’ensemble comprend aussi le bassin de compensation de Mohelno et la centrale de pompage-turbinage de Dalešice, qui répond aux pointes de consommation. La vallée noyée est devenue un lac long et sinueux, bordé de pentes boisées, de rochers et de criques."
  },
  "it": {
    "locale": "it_IT",
    "name": "Bacino di Dalešice",
    "title": "Bacino di Dalešice – acque profonde e rive boscose | Europe Explorer",
    "description": "Scopri il bacino di Dalešice nella Vysočina: insenature profonde, rive boscose, escursioni in battello e una centrale di pompaggio.",
    "kicker": "Una valle sommersa tra ingegneria e paesaggio naturale",
    "lead": "Il bacino di Dalešice ha trasformato la valle della Jihlava in un lago sinuoso tra boschi, rocce e insenature. Oggi unisce storia industriale, navigazione e angoli tranquilli.",
    "support": "La mappa Europe Explorer mostra il bacino, le sue rive, i villaggi vicini e i luoghi da visitare.",
    "cta": "Esplora il bacino sulla mappa",
    "storyTitle": "La valle della Jihlava trasformata in lago",
    "factLabel": "Lo sapevi?",
    "fact": "Il bacino raggiunge 85,5 metri di profondità e la sommità della diga presso Kramolín è lunga 300 metri.",
    "imageAlt": "Veduta aerea del bacino di Dalešice con le rive boscose",
    "back": "Torna alla regione di Vysočina",
    "story": "Il bacino di Dalešice fu creato sul fiume Jihlava durante la costruzione della centrale nucleare di Dukovany. L’opera venne realizzata tra il 1970 e il 1978; oggi il bacino principale è tra i più profondi della Cechia e raggiunge in alcuni punti gli 85,5 metri. La diga in pietrame presso Kramolín misura 300 metri lungo il coronamento. L’acqua accumulata serve alla produzione di energia, agli usi industriali e alla regolazione della portata del fiume. Il sistema comprende anche il bacino di compensazione di Mohelno e la centrale di pompaggio di Dalešice, che copre i picchi di domanda elettrica. La valle allagata è diventata un lago lungo e sinuoso, racchiuso tra pendii boscosi, rocce e insenature."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Stuwmeer van Dalešice",
    "title": "Stuwmeer van Dalešice – diep water en beboste baaien | Europe Explorer",
    "description": "Ontdek het stuwmeer van Dalešice in Vysočina: diepe baaien, beboste oevers, boottochten en een belangrijke pompcentrale.",
    "kicker": "Een overstroomd rivierdal waar techniek en natuur samenkomen",
    "lead": "Het waterwerk van Dalešice veranderde het dal van de Jihlava in een kronkelend meer tussen bossen, rotsen en baaien. Het gebied combineert technisch erfgoed met varen en rustige natuur.",
    "support": "De Europe Explorer-kaart toont het stuwmeer, de oevers, omliggende dorpen en bezienswaardigheden in hun omgeving.",
    "cta": "Ontdek het stuwmeer op de kaart",
    "storyTitle": "Het Jihlava-dal veranderde in een merenlandschap",
    "factLabel": "Wist je dat?",
    "fact": "Het stuwmeer is op het diepste punt 85,5 meter diep en de kruin van de dam bij Kramolín is 300 meter lang.",
    "imageAlt": "Luchtfoto van het stuwmeer van Dalešice met beboste oevers",
    "back": "Terug naar de regio Vysočina",
    "story": "Het stuwmeer van Dalešice ontstond in de Jihlava tijdens de bouw van de kerncentrale Dukovany. Het waterbouwkundige project werd tussen 1970 en 1978 aangelegd. Het hoofdreservoir behoort tot de diepste van Tsjechië en is op sommige plaatsen 85,5 meter diep. De stenen stuwdam bij Kramolín is 300 meter lang over de kruin. Het opgeslagen water dient voor energieproductie, industriële watervoorziening en het reguleren van de rivierafvoer. Het systeem omvat ook het compensatiemeer Mohelno en de pompcentrale Dalešice, die helpt pieken in de elektriciteitsvraag op te vangen. Het ondergelopen rivierdal veranderde in een lang, kronkelend meer tussen beboste hellingen, rotsen en baaien. Een rondvaartboot vaart over het water; de oevers trekken vissers, zwemmers, fietsers en kampeerders."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'cz-vysocina' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Vysočina'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BodyOfWater',
      name: t.name,
      alternateName: ['Vodní nádrž Dalešice', 'Dalešice Reservoir', 'Dalešice-Stausee'],
      
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.164569444444, longitude: 16.082497222222 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vysočina, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 3, name: 'Krkonoše', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1402" height="930" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/czechia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
