import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hlinsko'
const DESTINATION_ID = 'cz-hlinsko'
const REGION_ID = 'cz-east-bohemia'
const CENTER = { lat: '49.761', lon: '15.906', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Hlinsko%2C_Betl%C3%A9m.jpg/960px-Hlinsko%2C_Betl%C3%A9m.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hlinsko,_Betl%C3%A9m.jpg',
  author: 'Stanislav Dusík',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {"cs":{"locale":"cs_CZ","title":"Hlinsko – Betlém, roubené domky a masopustní tradice | Europe Explorer","description":"Objevte Hlinsko: historický Betlém s roubenými domky, řemeslnou minulostí a masopustními tradicemi zapsanými na seznamu UNESCO.","kicker":"Město, kde stále žije příběh lidových řemesel","lead":"Hlinsko zve do čtvrti Betlém, mezi roubené domky řemeslníků, starou tvrz a tradice masopustu, které proslavily celý region.","storyTitle":"Betlém: čtvrť řemeslníků, která přežila čas","factLabel":"Věděli jste?","fact":"Muzeum v Hlinsku bylo založeno roku 1874 a patří k nejstarším v Čechách.","support":"Prozkoumejte historický střed Hlinska, Betlém i zajímavá místa v okolní krajině na mapě Europe Exploreru.","cta":"Prozkoumat Hlinsko","back":"Zpět na Europe Explorer","imageAlt":"Roubené a zděné historické domy v památkové rezervaci Betlém v Hlinsku.","hook":"Hlinsko leží v kotlině na Chrudimce, na pomezí Českomoravské vrchoviny a Železných hor. Jeho jméno připomíná hlínu, která dala zdejšímu hrnčířství surovinu už v 15. století. Nejvýraznější tváří města je Betlém: soubor roubených a zděných domků, které si od poloviny 18. století stavěli drobní řemeslníci na pravém břehu řeky. V sousedství tvrze a kostela tak vznikla čtvrť hrnčířů, tkalců, ševců i hračkářů. Zachráněná část byla roku 1995 prohlášena památkovou rezervací lidové architektury. Dnes v ní Muzeum v přírodě Vysočina přibližuje někdejší dílny a domácnosti. Masopustní obchůzky a masky z Hlinecka zapsalo UNESCO roku 2010 na seznam nehmotného kulturního dědictví. K místní historii patří také tvrz doložená roku 1413, barokní kostel a muzeum z roku 1874."},"de":{"locale":"de_DE","title":"Hlinsko – Betlém, historische Handwerkerhäuser und Fasching | Europe Explorer","description":"Entdecken Sie Hlinsko mit dem Viertel Betlém, historischen Handwerkerhäusern und den UNESCO-geschützten Faschingstraditionen.","kicker":"Eine Stadt, in der das Handwerk weiterlebt","lead":"Hlinsko lädt in das Viertel Betlém ein: zu historischen Handwerkerhäusern, einer alten Festung und Faschingstraditionen, die die ganze Region prägen.","storyTitle":"Betlém: ein Handwerkerviertel im Wandel der Zeit","factLabel":"Schon gewusst?","fact":"Das Museum in Hlinsko wurde 1874 gegründet und zählt zu den ältesten in Böhmen.","support":"Entdecken Sie die Altstadt von Hlinsko, Betlém und interessante Orte der umliegenden Landschaft auf der Europe-Explorer-Karte.","cta":"Hlinsko entdecken","back":"Zurück zu Europe Explorer","imageAlt":"Historische Block- und Fachwerkhäuser im Denkmalreservat Betlém in Hlinsko.","hook":"Hlinsko liegt im Tal der Chrudimka zwischen der Böhmisch-Mährischen Höhe und dem Eisengebirge. Sein Name erinnert an den Ton, der seit dem 15. Jahrhundert das örtliche Töpferhandwerk prägte. Das besondere Gesicht der Stadt zeigt das Viertel Betlém: eine Gruppe von Block- und Fachwerkhäusern, die kleine Handwerker seit der Mitte des 18. Jahrhunderts am rechten Flussufer errichteten. Neben Festung und Kirche entstand ein Viertel von Töpfern, Webern, Schuhmachern und Spielzeugmachern. Der erhaltene Teil wurde 1995 zum Denkmalreservat der Volksarchitektur erklärt. Heute zeigt das Freilichtmuseum Vysočina in den Häusern frühere Werkstätten und Wohnräume. Die Faschingsumzüge und Masken der Region wurden 2010 von der UNESCO als immaterielles Kulturerbe anerkannt. Zur Stadtgeschichte gehören auch die 1413 erstmals erwähnte Festung, die barocke Geburtskirche Mariens und das 1874 gegründete Museum."},"en":{"locale":"en_US","title":"Hlinsko – Betlém, timber cottages and Shrovetide traditions | Europe Explorer","description":"Discover Hlinsko, its Betlém quarter of historic craft cottages and the UNESCO-listed Shrovetide traditions of the region.","kicker":"A town where the story of folk crafts lives on","lead":"Hlinsko invites you into Betlém, a quarter of historic craft cottages, an old fortress and Shrovetide customs that made the region famous.","storyTitle":"Betlém: a craftspeople’s quarter that endured","factLabel":"Did you know?","fact":"The museum in Hlinsko was founded in 1874 and is among the oldest in Bohemia.","support":"Explore Hlinsko’s historic centre, Betlém and points of interest in the surrounding countryside on the Europe Explorer map.","cta":"Explore Hlinsko","back":"Back to Europe Explorer","imageAlt":"Historic timber and masonry cottages in the Betlém conservation area of Hlinsko.","hook":"Hlinsko lies in a valley on the Chrudimka River, where the Bohemian-Moravian Highlands meet the Iron Mountains. Its most distinctive quarter is Betlém, a group of timber and masonry cottages built by small-scale craftsmen on the river’s right bank from the mid-18th century. Beside the old fortress and church grew a working community of potters, weavers, shoemakers and toymakers. The surviving ensemble became a folk-architecture conservation reserve in 1995. Today, the Vysočina Open-Air Museum brings its former workshops and homes to life. The wider Hlinecko area is known for Shrovetide rounds and traditional masks, inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity in 2010. Other traces of the town’s past include a fortress recorded in 1413, the Baroque Church of the Nativity of the Virgin Mary and a municipal museum founded in 1874."},"es":{"locale":"es_ES","title":"Hlinsko – Betlém, casas tradicionales y carnaval | Europe Explorer","description":"Descubre Hlinsko, el barrio histórico de Betlém y las tradiciones carnavalescas de la región reconocidas por la UNESCO.","kicker":"Una ciudad donde perdura la memoria de los oficios","lead":"Hlinsko invita a recorrer Betlém, un barrio de antiguas casas artesanas, una fortaleza histórica y tradiciones de carnaval famosas en la región.","storyTitle":"Betlém: el barrio artesano que resistió al tiempo","factLabel":"¿Sabías que…?","fact":"El museo de Hlinsko se fundó en 1874 y es uno de los más antiguos de Bohemia.","support":"Explora en el mapa de Europe Explorer el centro histórico de Hlinsko, Betlém y los lugares de interés del paisaje cercano.","cta":"Explorar Hlinsko","back":"Volver a Europe Explorer","imageAlt":"Casas históricas de madera y mampostería en la reserva de Betlém, en Hlinsko.","hook":"Hlinsko se encuentra en un valle del río Chrudimka, entre las Tierras Altas de Bohemia y Moravia y los Montes de Hierro. Su nombre recuerda la arcilla que impulsó la alfarería local desde el siglo XV. El carácter más singular de la ciudad se descubre en Betlém: un conjunto de casas de madera y mampostería que pequeños artesanos levantaron en la orilla derecha del río desde mediados del siglo XVIII. Junto a la antigua fortaleza y la iglesia surgió un barrio de alfareros, tejedores, zapateros y fabricantes de juguetes. La parte conservada fue declarada reserva patrimonial de arquitectura popular en 1995. Hoy, el Museo al Aire Libre de Vysočina muestra antiguos talleres y viviendas. Las máscaras y rondas de carnaval del Hlinecko forman parte del patrimonio inmaterial de la UNESCO desde 2010."},"fr":{"locale":"fr_FR","title":"Hlinsko – Betlém, maisons d’artisans et traditions du carnaval | Europe Explorer","description":"Découvrez Hlinsko, le quartier historique de Betlém et les traditions carnavalesques de la région inscrites à l’UNESCO.","kicker":"Une ville où l’artisanat populaire reste vivant","lead":"Hlinsko vous invite à découvrir Betlém, ses maisons d’artisans, son ancienne forteresse et les traditions carnavalesques de la région.","storyTitle":"Betlém : un quartier d’artisans qui a traversé le temps","factLabel":"Le saviez-vous ?","fact":"Le musée de Hlinsko a été fondé en 1874 et compte parmi les plus anciens de Bohême.","support":"Explorez sur la carte Europe Explorer le centre historique de Hlinsko, Betlém et les lieux intéressants des environs.","cta":"Explorer Hlinsko","back":"Retour à Europe Explorer","imageAlt":"Maisons historiques en bois et en maçonnerie dans la réserve de Betlém à Hlinsko.","hook":"Hlinsko s’étend dans la vallée de la Chrudimka, entre les hautes terres de Bohême-Moravie et les monts de Fer. Son nom évoque l’argile qui a favorisé la poterie locale dès le XVe siècle. Le visage le plus singulier de la ville se découvre à Betlém : un ensemble de maisons en bois et en maçonnerie que de petits artisans ont bâti sur la rive droite du fleuve à partir du milieu du XVIIIe siècle. Près de l’ancienne forteresse et de l’église s’est formé un quartier de potiers, tisserands, cordonniers et fabricants de jouets. La partie préservée a été classée réserve d’architecture populaire en 1995. Aujourd’hui, le musée de plein air de Vysočina fait revivre les anciens ateliers et logements. Les masques et tournées carnavalesques du Hlinecko sont reconnus par l’UNESCO depuis 2010."},"it":{"locale":"it_IT","title":"Hlinsko – Betlém, case degli artigiani e tradizioni carnevalesche | Europe Explorer","description":"Scopri Hlinsko, il quartiere storico di Betlém e le tradizioni carnevalesche della regione riconosciute dall’UNESCO.","kicker":"Una città in cui vive ancora la memoria dei mestieri","lead":"Hlinsko invita a visitare Betlém, tra antiche case artigiane, una fortezza storica e tradizioni carnevalesche note in tutta la regione.","storyTitle":"Betlém: il quartiere degli artigiani che ha resistito al tempo","factLabel":"Lo sapevi?","fact":"Il museo di Hlinsko fu fondato nel 1874 ed è tra i più antichi della Boemia.","support":"Esplora sulla mappa Europe Explorer il centro storico di Hlinsko, Betlém e i luoghi interessanti del paesaggio circostante.","cta":"Esplora Hlinsko","back":"Torna a Europe Explorer","imageAlt":"Case storiche in legno e muratura nella riserva di Betlém a Hlinsko.","hook":"Hlinsko sorge nella valle della Chrudimka, tra gli altopiani boemo-moravi e i Monti di Ferro. Il suo nome richiama l’argilla che alimentò la ceramica locale fin dal XV secolo. Il volto più caratteristico della città si scopre a Betlém: un insieme di case in legno e muratura che piccoli artigiani iniziarono a costruire sulla riva destra del fiume dalla metà del Settecento. Accanto all’antica fortezza e alla chiesa nacque un quartiere di vasai, tessitori, calzolai e fabbricanti di giocattoli. La parte conservata è stata dichiarata riserva monumentale dell’architettura popolare nel 1995. Oggi il Museo all’aperto di Vysočina racconta le antiche botteghe e abitazioni. Le maschere e le processioni carnevalesche del Hlinecko sono patrimonio immateriale UNESCO dal 2010."},"nl":{"locale":"nl_NL","title":"Hlinsko – Betlém, ambachtshuizen en vastentradities | Europe Explorer","description":"Ontdek Hlinsko, de historische wijk Betlém en de UNESCO-erkende vastentradities van de streek.","kicker":"Een stad waar oude ambachten blijven leven","lead":"Hlinsko nodigt je uit in Betlém, een wijk met historische ambachtshuizen, een oude vesting en vastentradities die de streek beroemd maakten.","storyTitle":"Betlém: een ambachtswijk die de tijd doorstond","factLabel":"Wist je dat?","fact":"Het museum in Hlinsko werd opgericht in 1874 en behoort tot de oudste van Bohemen.","support":"Ontdek op de Europe Explorer-kaart het historische centrum van Hlinsko, Betlém en bijzondere plekken in het omliggende landschap.","cta":"Ontdek Hlinsko","back":"Terug naar Europe Explorer","imageAlt":"Historische houten en stenen huizen in het beschermde Betlém-gebied in Hlinsko.","hook":"Hlinsko ligt in een vallei aan de Chrudimka, waar de Boheems-Moravische Hooglanden overgaan in het IJzergebergte. De naam verwijst naar de klei die vanaf de 15e eeuw de pottenbakkersnijverheid mogelijk maakte. Het meest bijzondere deel van de stad is Betlém: een groep houten en stenen huizen die kleine ambachtslieden vanaf het midden van de 18e eeuw op de rechteroever bouwden. Naast de oude vesting en kerk ontstond een wijk van pottenbakkers, wevers, schoenmakers en speelgoedmakers. Het bewaard gebleven deel werd in 1995 beschermd als reservaat voor volksarchitectuur. Tegenwoordig toont het openluchtmuseum Vysočina er vroegere werkplaatsen en woningen. De maskers en carnavalsoptochten van Hlinecko staan sinds 2010 op de UNESCO-lijst voor immaterieel erfgoed."}}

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
    item.id === REGION_ID &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.source_file &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || REGION_FALLBACK[lang]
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
    (region ? '<a href="/' + lang + escapeHtml(region.route) + '">' + escapeHtml(regionName) + '</a>' :
      '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Hlinsko</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Hlinsko',
      alternateName: ['Hlinsko in Böhmen'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.761, longitude: 15.906 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Pardubice Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/east-bohemia') },
        { '@type': 'ListItem', position: 3, name: 'Hlinsko', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hlinsko</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="616" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
