import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prelouc'
const DESTINATION_ID = 'cz-prelouc'
const REGION_ID = 'cz-east-bohemia'
const CENTER = { lat: '50.0394989', lon: '15.5613497', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Ob%C4%8Dansk%C3%A1_z%C3%A1lo%C5%BEna_na_Masarykov%C4%9B_n%C3%A1m%C4%9Bst%C3%AD_v_P%C5%99elou%C4%8Di.jpg/960px-Ob%C4%8Dansk%C3%A1_z%C3%A1lo%C5%BEna_na_Masarykov%C4%9B_n%C3%A1m%C4%9Bst%C3%AD_v_P%C5%99elou%C4%8Di.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ob%C4%8Dansk%C3%A1_z%C3%A1lo%C5%BEna_na_Masarykov%C4%9B_n%C3%A1m%C4%9Bst%C3%AD_v_P%C5%99elou%C4%8Di.jpg',
  author: 'Jáchym Opavský',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {"cs":{"locale":"cs_CZ","title":"Přelouč – románský kostel sv. Jakuba a novorenesanční záložna | Europe Explorer","description":"Objevte Přelouč: město s historií od roku 1086, kostelem sv. Jakuba a zdobenou novorenesanční Občanskou záložnou.","kicker":"Město na starém labském přechodu","lead":"Přelouč vyrostla u důležitého brodu přes Labe. Její příběh spojuje středověké klášterní dějiny, románský kostel a výraznou novorenesanční architekturu.","storyTitle":"Od klášterní osady k městu železnice","factLabel":"Věděli jste?","fact":"Přemysl Otakar II. povýšil Přelouč na městečko 8. září 1261. Občanská záložna na náměstí vznikla v letech 1899–1901.","support":"Na mapě Europe Exploreru prozkoumáte historické centrum, památky i místa v okolí Přelouče.","cta":"Prozkoumat Přelouč","back":"Zpět na Europe Explorer","imageAlt":"Novorenesanční budova Občanské záložny na Masarykově náměstí v Přelouči.","hook":"Přelouč patří k nejstarším doloženým sídlům východních Čech. Roku 1086 ji král Vratislav daroval benediktinskému klášteru v Opatovicích, s nímž byla spojena po tři století. Poloha u labského brodu jí přinesla význam na cestě mezi Kutnou Horou a Hradcem Králové; Přemysl Otakar II. ji 8. září 1261 povýšil na městečko. Roku 1421 však byla dobyta a zničena. Po renesanční obnově a potvrzení privilegií Rudolfem II. v roce 1580 přišly další války a požáry. Zásadní proměnu přinesla železnice v 19. století, která z Přelouče učinila důležité obchodní centrum regionu. Po požáru roku 1809 získalo centrum novou tvář: vedle původně románského kostela sv. Jakuba vyrostla novorenesanční Občanská záložna, dokončená v letech 1899–1901 podle návrhu Rudolfa Kříženeckého."},"de":{"locale":"de_DE","title":"Přelouč – Jakobskirche und Neorenaissance-Sparkasse | Europe Explorer","description":"Entdecken Sie Přelouč mit seiner alten Geschichte, der Jakobskirche und der prachtvollen Neorenaissance-Sparkasse.","kicker":"Eine Stadt am historischen Elbübergang","lead":"Přelouč entstand an einer wichtigen Furt über die Elbe. Ihre Geschichte verbindet klösterliche Anfänge, eine romanische Kirche und markante Neorenaissance-Architektur.","storyTitle":"Vom Klosterort zur Eisenbahnstadt","factLabel":"Schon gewusst?","fact":"Přemysl Ottokar II. erhob Přelouč am 8. September 1261 zum Städtchen. Die Sparkasse am Marktplatz entstand 1899 bis 1901.","support":"Entdecken Sie die Altstadt, ihre Bauwerke und weitere Orte in der Umgebung auf der Europe-Explorer-Karte.","cta":"Přelouč entdecken","back":"Zurück zu Europe Explorer","imageAlt":"Das Neorenaissance-Gebäude der Sparkasse am Masaryk-Platz in Přelouč.","hook":"Přelouč gehört zu den ältesten urkundlich belegten Orten Ostböhmens. 1086 schenkte König Vratislav den Ort dem Benediktinerkloster Opatowitz, mit dem seine Geschichte drei Jahrhunderte verbunden blieb. Eine Elbfurt machte ihn zu einem wichtigen Übergang zwischen Kuttenberg und Königgrätz. Am 8. September 1261 erhob Přemysl Ottokar II. Přelouč zum Städtchen. 1421 wurde es erobert und zerstört. Später erhielt der Ort ein Renaissancegepräge; 1580 bestätigte Rudolf II. seine Privilegien als königliche Kammerstadt. Die Eisenbahn brachte im 19. Jahrhundert Aufschwung. Der Stadtbrand von 1809 prägte das Zentrum. Heute stehen dort die ursprünglich romanische Jakobskirche und die reich verzierte Neorenaissance-Sparkasse, die 1899 bis 1901 nach Plänen von Rudolf Kříženecký entstand."},"en":{"locale":"en_US","title":"Přelouč – St James’s Church and the Neo-Renaissance Savings Bank | Europe Explorer","description":"Explore Přelouč, a historic Elbe crossing with a Romanesque church and an ornate Neo-Renaissance landmark.","kicker":"A town shaped by an ancient Elbe crossing","lead":"Přelouč grew beside an important ford across the Elbe. Its story brings together medieval monastic history, a Romanesque church and striking Neo-Renaissance architecture.","storyTitle":"From monastery settlement to railway town","factLabel":"Did you know?","fact":"Přemysl Otakar II elevated Přelouč to market-town status on 8 September 1261. Its Civic Savings Bank was built in 1899–1901.","support":"Explore Přelouč’s historic centre, landmarks and nearby places on the Europe Explorer map.","cta":"Explore Přelouč","back":"Back to Europe Explorer","imageAlt":"The Neo-Renaissance Civic Savings Bank on Masaryk Square in Přelouč.","hook":"Přelouč is among the oldest documented settlements in eastern Bohemia. In 1086, King Vratislaus granted it to the Benedictine monastery at Opatovice, whose influence lasted for three centuries. A ford across the Elbe made it an important crossing between Kutná Hora and Hradec Králové. On 8 September 1261, Přemysl Otakar II elevated it to a market town. In 1421 it was captured and destroyed. Later it took on a Renaissance character, and Rudolf II confirmed its royal chamber-town privileges in 1580. The railway transformed Přelouč in the 19th century and strengthened trade. The fire of 1809 reshaped the centre. Today, the originally Romanesque Church of St James stands beside the richly decorated Neo-Renaissance Civic Savings Bank, built in 1899–1901 to a design by Rudolf Kříženecký."},"es":{"locale":"es_ES","title":"Přelouč – iglesia de Santiago y Caja de Ahorros neorrenacentista | Europe Explorer","description":"Descubre Přelouč, su historia medieval, la iglesia de origen románico y la singular Caja de Ahorros neorrenacentista.","kicker":"Una ciudad junto a un antiguo paso del Elba","lead":"Přelouč nació junto a un importante vado del Elba. Su historia reúne el pasado monástico medieval, una iglesia románica y una destacada arquitectura neorrenacentista.","storyTitle":"De asentamiento monástico a ciudad ferroviaria","factLabel":"¿Sabías que…?","fact":"Přemysl Otakar II concedió a Přelouč el rango de villa el 8 de septiembre de 1261. Su Caja de Ahorros se construyó entre 1899 y 1901.","support":"Explora el centro histórico, sus monumentos y otros lugares cercanos en el mapa de Europe Explorer.","cta":"Explorar Přelouč","back":"Volver a Europe Explorer","imageAlt":"Edificio neorrenacentista de la Caja de Ahorros Cívica en la plaza Masaryk de Přelouč.","hook":"Přelouč es uno de los asentamientos documentados más antiguos de Bohemia oriental. En 1086, el rey Vratislao donó la localidad al monasterio benedictino de Opatovice, ligado a su historia durante tres siglos. Un vado del Elba convirtió el lugar en un paso importante entre Kutná Hora y Hradec Králové. El 8 de septiembre de 1261, Přemysl Otakar II le concedió el rango de villa. En 1421 fue conquistada y destruida. Más tarde adquirió un carácter renacentista y, en 1580, Rodolfo II confirmó sus privilegios de ciudad de cámara real. El ferrocarril impulsó el comercio en el siglo XIX. El incendio de 1809 transformó el centro; hoy destacan la iglesia de Santiago, de origen románico, y la Caja de Ahorros Cívica neorrenacentista, construida entre 1899 y 1901 según el proyecto de Rudolf Kříženecký."},"fr":{"locale":"fr_FR","title":"Přelouč – église Saint-Jacques et caisse d’épargne néo-Renaissance | Europe Explorer","description":"Découvrez Přelouč, son histoire médiévale, son église romane et sa remarquable caisse d’épargne néo-Renaissance.","kicker":"Une ville née près d’un ancien gué sur l’Elbe","lead":"Přelouč s’est développée près d’un gué important sur l’Elbe. Son histoire mêle héritage monastique médiéval, église romane et architecture néo-Renaissance.","storyTitle":"Du domaine monastique à la ville du chemin de fer","factLabel":"Le saviez-vous ?","fact":"Přemysl Otakar II éleva Přelouč au rang de bourg le 8 septembre 1261. Sa caisse d’épargne fut construite de 1899 à 1901.","support":"Explorez le centre historique, ses monuments et les environs sur la carte Europe Explorer.","cta":"Explorer Přelouč","back":"Retour à Europe Explorer","imageAlt":"La caisse d’épargne civique néo-Renaissance sur la place Masaryk à Přelouč.","hook":"Přelouč compte parmi les plus anciens lieux attestés de Bohême orientale. En 1086, le roi Vratislav donna le village au monastère bénédictin d’Opatovice, auquel son histoire resta liée trois siècles. Un gué sur l’Elbe en fit un passage important entre Kutná Hora et Hradec Králové. Le 8 septembre 1261, Přemysl Otakar II l’éleva au rang de bourg. En 1421, la ville fut prise et détruite. Elle adopta ensuite un visage Renaissance et, en 1580, Rodolphe II confirma ses privilèges de ville de chambre royale. Le chemin de fer stimula le commerce au XIXe siècle. L’incendie de 1809 marqua le centre. On y découvre l’église Saint-Jacques, d’origine romane, et la Caisse d’épargne civique néo-Renaissance, construite de 1899 à 1901 d’après les plans de Rudolf Kříženecký."},"it":{"locale":"it_IT","title":"Přelouč – chiesa di San Giacomo e Cassa di risparmio neorinascimentale | Europe Explorer","description":"Scopri Přelouč, la sua storia medievale, la chiesa romanica e la raffinata Cassa di risparmio neorinascimentale.","kicker":"Una città nata presso un antico guado sull’Elba","lead":"Přelouč si sviluppò accanto a un importante guado sull’Elba. La sua storia unisce origini monastiche medievali, una chiesa romanica e un’architettura neorinascimentale.","storyTitle":"Da insediamento monastico a città ferroviaria","factLabel":"Lo sapevi?","fact":"Přemysl Otakar II elevò Přelouč al rango di borgo l’8 settembre 1261. La Cassa di risparmio fu costruita tra il 1899 e il 1901.","support":"Esplora il centro storico, i monumenti e i luoghi vicini sulla mappa di Europe Explorer.","cta":"Esplora Přelouč","back":"Torna a Europe Explorer","imageAlt":"La Cassa di risparmio civica neorinascimentale in piazza Masaryk a Přelouč.","hook":"Přelouč è uno dei centri abitati documentati più antichi della Boemia orientale. Nel 1086 il re Vratislao donò il villaggio al monastero benedettino di Opatovice, al quale rimase legato per tre secoli. Un guado sull’Elba rese la località un passaggio importante tra Kutná Hora e Hradec Králové. L’8 settembre 1261 Přemysl Otakar II la elevò al rango di borgo. Nel 1421 fu conquistata e distrutta. In seguito assunse un aspetto rinascimentale e nel 1580 Rodolfo II confermò i suoi privilegi di città camerale reale. La ferrovia favorì il commercio nell’Ottocento. L’incendio del 1809 trasformò il centro. Oggi vi si affiancano la chiesa di San Giacomo, dalle origini romaniche, e la Cassa di risparmio civica neorinascimentale, costruita tra il 1899 e il 1901 su progetto di Rudolf Kříženecký."},"nl":{"locale":"nl_NL","title":"Přelouč – Sint-Jacobskerk en neorenaissance-spaarbank | Europe Explorer","description":"Ontdek Přelouč, een historische Elbe-oversteek met een romaanse kerk en een opvallend neorenaissancegebouw.","kicker":"Een stad bij een oude oversteek van de Elbe","lead":"Přelouč groeide bij een belangrijke doorwaadbare plaats in de Elbe. De geschiedenis verbindt een middeleeuws kloosterverleden, een romaanse kerk en opvallende neorenaissance-architectuur.","storyTitle":"Van kloosternederzetting tot spoorwegstad","factLabel":"Wist je dat?","fact":"Přemysl Otakar II verhief Přelouč op 8 september 1261 tot marktplaats. De Burgerlijke Spaarbank werd gebouwd in 1899–1901.","support":"Ontdek het historische centrum, de bezienswaardigheden en plekken in de omgeving op de kaart van Europe Explorer.","cta":"Ontdek Přelouč","back":"Terug naar Europe Explorer","imageAlt":"Het neorenaissancegebouw van de Burgerlijke Spaarbank aan het Masarykplein in Přelouč.","hook":"Přelouč behoort tot de oudste gedocumenteerde plaatsen van Oost-Bohemen. In 1086 schonk koning Vratislav het dorp aan het benedictijnenklooster in Opatovice; de band bleef drie eeuwen bestaan. De Elbefurt maakte Přelouč tot een belangrijke oversteek tussen Kutná Hora en Hradec Králové. Op 8 september 1261 verhief Přemysl Otakar II de plaats tot marktplaats. Later kreeg Přelouč een renaissance-uitstraling en bevestigde Rudolf II in 1580 de privileges van een koninklijke kamerstad. De spoorweg gaf de handel in de negentiende eeuw een impuls. De stadsbrand van 1809 veranderde het centrum. Nu staan de oorspronkelijk romaanse Sint-Jacobskerk en de rijk versierde neorenaissance Burgerlijke Spaarbank centraal, gebouwd in 1899–1901 naar ontwerp van Rudolf Kříženecký."}}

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
    '<span aria-hidden="true">›</span><span aria-current="page">Přelouč</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Přelouč',
      alternateName: ['Přelouč in Böhmen'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.0394989, longitude: 15.5613497 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Pardubice Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/east-bohemia') },
        { '@type': 'ListItem', position: 3, name: 'Přelouč', item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Přelouč</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
