import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/pacov'
const DESTINATION_ID = 'cz-pacov'
const REGION_ID = 'cz-vysocina'
const CENTER = { lat: '49.4732', lon: '15.0035', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Pacov.jpg/1280px-Pacov.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pacov.jpg',
  author: 'Flipper77',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {"cs":{"locale":"cs_CZ","title":"Pacov – zámek, kostely a počátky motocyklového sportu | Europe Explorer","description":"Objevte Pacov: historický zámek s klášterním areálem, kostel sv. Michaela a příběh Pacovského okruhu.","kicker":"Historické město s příběhem, který překročil hranice Vysočiny","lead":"Pacov spojuje středověké kořeny, zámecký areál s klášterní minulostí a místo, kde se psaly rané dějiny mezinárodního motocyklového sportu.","storyTitle":"Od středověkého hradu k závodnímu okruhu","factLabel":"Věděli jste?","fact":"Pacovský okruh hostil mezinárodní motocyklový závod už v roce 1906.","support":"Prozkoumejte zámek, historické centrum i další místa Pacova na mapě Europe Exploreru.","cta":"Prozkoumat Pacov","back":"Zpět na Europe Explorer","imageAlt":"Historické centrum Pacova se zámkem a kostely sv. Václava a sv. Michaela.","hook":"Pacov leží na pomezí Českomoravské vrchoviny a jižních Čech, mezi Pelhřimovem a Táborem. Jeho historické jádro má kořeny ve druhé polovině 13. století; první písemná zmínka pochází z roku 1316. Dominantou je někdejší hrad a pozdější zámek, který se v 18. století proměnil v karmelitánský klášter s kostelem sv. Václava. Dnes v areálu sídlí také Městské muzeum Antonína Sovy, připomínající básníka narozeného v Pacově. Nedaleko stojí děkanský kostel sv. Michaela s gotickými kořeny a cennými kamenickými detaily. Město má i nečekanou sportovní kapitolu: Pacovský okruh hostil roku 1906 mezinárodní motocyklový závod a Pacov se zapsal do počátků motocyklového sportu. Při procházce tu vedle sebe objevíte zámeckou architekturu, sakrální památky i příběh rychlosti, který přesahuje hranice Vysočiny."},"de":{"locale":"de_DE","title":"Pacov – Schloss, Kirchen und frühe Motorradgeschichte | Europe Explorer","description":"Entdecken Sie Pacov mit Schloss- und Klosteranlage, der St.-Michaels-Kirche und der Geschichte des Pacov-Rings.","kicker":"Eine historische Stadt mit einer Geschichte weit über Vysočina hinaus","lead":"Pacov verbindet mittelalterliche Wurzeln, eine Schlossanlage mit Klostergeschichte und einen frühen Schauplatz des internationalen Motorradsports.","storyTitle":"Von der mittelalterlichen Burg zur Rennstrecke","factLabel":"Schon gewusst?","fact":"Auf dem Pacov-Ring fand bereits 1906 ein internationales Motorradrennen statt.","support":"Entdecken Sie das Schloss, die Altstadt und weitere Orte von Pacov auf der Europe-Explorer-Karte.","cta":"Pacov entdecken","back":"Zurück zu Europe Explorer","imageAlt":"Historisches Zentrum von Pacov mit Schloss sowie den Kirchen St. Wenzel und St. Michael.","hook":"Pacov liegt zwischen der Böhmisch-Mährischen Höhe und Südböhmen, zwischen Pelhřimov und Tábor. Die Altstadt entstand in der zweiten Hälfte des 13. Jahrhunderts; erstmals erwähnt wurde der Ort 1316. Eine ehemalige Burg prägt das Stadtbild; später wurde sie zum Schloss und im 18. Jahrhundert zum Karmelitenkloster mit der Wenzelskirche. Heute beherbergt die Anlage das Stadtmuseum Antonín Sova, das an den in Pacov geborenen Dichter erinnert. Nahebei steht die Dekanatskirche St. Michael mit gotischem Kern und wertvollen Steindetails. Pacov hat auch ein ungewöhnliches Sportkapitel: Auf dem Pacov-Ring fand 1906 ein internationales Motorradrennen statt. Damit zählt Pacov zu den Orten des Motorradsports. Ein Rundgang verbindet Schlossarchitektur, sakrale Bauwerke und Rennsportgeschichte."},"en":{"locale":"en_US","title":"Pacov – a château, historic churches and motorcycle heritage | Europe Explorer","description":"Discover Pacov, its château and former monastery, the Church of St Michael and the story of the historic Pacov circuit.","kicker":"A historic town with a story beyond the Vysočina","lead":"Pacov brings together medieval origins, a château shaped by monastic history and an early chapter in international motorcycle sport.","storyTitle":"From medieval castle to racing circuit","factLabel":"Did you know?","fact":"The Pacov circuit hosted an international motorcycle race as early as 1906.","support":"Explore the château, historic centre and other places in Pacov on the Europe Explorer map.","cta":"Explore Pacov","back":"Back to Europe Explorer","imageAlt":"Historic centre of Pacov with its château and the churches of St Wenceslas and St Michael.","hook":"Pacov lies between the Bohemian-Moravian Highlands and South Bohemia, between Pelhřimov and Tábor. Its historic centre dates from the second half of the 13th century; the first written record comes from 1316. A former castle shapes the skyline; later it became a château and, in the 18th century, a Carmelite monastery with the Church of St Wenceslas. The complex now houses the Antonín Sova Town Museum, commemorating the poet born in Pacov. Nearby, the Dean’s Church of St Michael preserves medieval origins and notable stonework. Pacov also has an unexpected place in sporting history: its circuit hosted an international motorcycle race in 1906, making the town an early location in motorcycle sport. A walk brings together château architecture, sacred landmarks and racing history."},"es":{"locale":"es_ES","title":"Pacov – palacio, iglesias históricas y motociclismo | Europe Explorer","description":"Descubre Pacov, su palacio y antiguo monasterio, la iglesia de San Miguel y la historia del circuito de motociclismo.","kicker":"Una ciudad histórica con una historia que va más allá de Vysočina","lead":"Pacov reúne raíces medievales, un conjunto palaciego de pasado monástico y un capítulo temprano del motociclismo internacional.","storyTitle":"Del castillo medieval al circuito de carreras","factLabel":"¿Sabías que…?","fact":"El circuito de Pacov acogió una carrera internacional de motociclismo ya en 1906.","support":"Explora el palacio, el centro histórico y otros lugares de Pacov en el mapa de Europe Explorer.","cta":"Explorar Pacov","back":"Volver a Europe Explorer","imageAlt":"Centro histórico de Pacov con el palacio y las iglesias de San Wenceslao y San Miguel.","hook":"Pacov se encuentra entre las Tierras Altas de Bohemia y Moravia y Bohemia del Sur, entre Pelhřimov y Tábor. Su centro histórico nació en la segunda mitad del siglo XIII; la primera mención escrita data de 1316. Destaca un antiguo castillo, convertido más tarde en palacio y, en el siglo XVIII, en monasterio carmelita junto a la iglesia de San Wenceslao. El conjunto alberga el Museo Municipal Antonín Sova, que recuerda al poeta nacido en Pacov. Cerca se alza la iglesia decanal de San Miguel, de raíces góticas y detalles de piedra. La ciudad guarda una historia deportiva inesperada: su circuito acogió en 1906 una carrera internacional de motociclismo y situó a Pacov entre los primeros escenarios de este deporte. Un paseo reúne arquitectura palaciega, monumentos religiosos y velocidad."},"fr":{"locale":"fr_FR","title":"Pacov – château, églises historiques et histoire du motocyclisme | Europe Explorer","description":"Découvrez Pacov, son château et son ancien monastère, l’église Saint-Michel et l’histoire du circuit motocycliste.","kicker":"Une ville historique dont l’histoire dépasse la région de Vysočina","lead":"Pacov associe des origines médiévales, un château marqué par son passé monastique et un chapitre pionnier du motocyclisme international.","storyTitle":"Du château médiéval au circuit de course","factLabel":"Le saviez-vous ?","fact":"Le circuit de Pacov accueillit une course internationale de motocyclisme dès 1906.","support":"Explorez le château, le centre historique et d’autres lieux de Pacov sur la carte Europe Explorer.","cta":"Explorer Pacov","back":"Retour à Europe Explorer","imageAlt":"Centre historique de Pacov avec le château et les églises Saint-Venceslas et Saint-Michel.","hook":"Pacov se situe entre les Hautes Terres de Bohême-Moravie et la Bohême du Sud, entre Pelhřimov et Tábor. Son centre historique remonte à la seconde moitié du XIIIe siècle ; la première mention écrite date de 1316. La ville est dominée par un ancien château, devenu résidence puis, au XVIIIe siècle, monastère carmélite avec l’église Saint-Venceslas. Le domaine accueille le musée municipal Antonín Sova, qui évoque le poète né à Pacov. À proximité se trouve l’église décanale Saint-Michel, d’origine gothique et remarquable par ses détails de pierre. Pacov possède aussi une histoire sportive inattendue : en 1906, son circuit accueillit une course internationale de motocyclisme. La ville compte parmi les premiers lieux de ce sport. Une promenade réunit architecture, monuments religieux et vitesse."},"it":{"locale":"it_IT","title":"Pacov – castello, chiese storiche e storia del motociclismo | Europe Explorer","description":"Scopri Pacov, il castello con il passato monastico, la chiesa di San Michele e la storia del circuito motociclistico.","kicker":"Una città storica con una storia che supera i confini della Vysočina","lead":"Pacov unisce origini medievali, un complesso castellano segnato dalla storia monastica e un capitolo pionieristico del motociclismo internazionale.","storyTitle":"Dal castello medievale al circuito di gara","factLabel":"Lo sapevi?","fact":"Nel 1906 il circuito di Pacov ospitò una gara motociclistica internazionale.","support":"Esplora il castello, il centro storico e altri luoghi di Pacov sulla mappa Europe Explorer.","cta":"Esplora Pacov","back":"Torna a Europe Explorer","imageAlt":"Centro storico di Pacov con il castello e le chiese di San Venceslao e San Michele.","hook":"Pacov si trova tra gli Altipiani boemo-moravi e la Boemia meridionale, fra Pelhřimov e Tábor. Il centro storico risale alla seconda metà del XIII secolo; la prima menzione scritta è del 1316. La città è segnata da un antico castello, trasformato in residenza e, nel XVIII secolo, in monastero carmelitano con la chiesa di San Venceslao. Oggi il complesso ospita il Museo civico Antonín Sova, che ricorda il poeta nato a Pacov. Poco distante sorge la chiesa decanale di San Michele, dalle origini gotiche e con dettagli in pietra. La città custodisce una storia sportiva sorprendente: nel 1906 il circuito di Pacov ospitò una gara motociclistica internazionale, tra i primi eventi di questo sport. Una passeggiata unisce castello, monumenti religiosi e velocità."},"nl":{"locale":"nl_NL","title":"Pacov – kasteel, historische kerken en motorsportgeschiedenis | Europe Explorer","description":"Ontdek Pacov met zijn kasteel en kloosterverleden, de Sint-Michaëlskerk en de geschiedenis van het historische racecircuit.","kicker":"Een historische stad met een verhaal dat verder reikt dan Vysočina","lead":"Pacov verbindt middeleeuwse wortels, een kasteelcomplex met een kloostergeschiedenis en een vroeg hoofdstuk uit de internationale motorsport.","storyTitle":"Van middeleeuwse burcht naar racecircuit","factLabel":"Wist je dat?","fact":"Op het circuit van Pacov werd al in 1906 een internationale motorrace gehouden.","support":"Ontdek het kasteel, het historische centrum en andere plekken in Pacov op de Europe Explorer-kaart.","cta":"Ontdek Pacov","back":"Terug naar Europe Explorer","imageAlt":"Historisch centrum van Pacov met het kasteel en de kerken van Sint-Wenceslaus en Sint-Michaël.","hook":"Pacov ligt tussen de Boheems-Moravische Hooglanden en Zuid-Bohemen, tussen Pelhřimov en Tábor. De historische kern ontstond in de tweede helft van de dertiende eeuw; de eerste schriftelijke vermelding dateert uit 1316. Een voormalige burcht werd later een kasteel en in de achttiende eeuw een karmelietenklooster met de Sint-Wenceslauskerk. Het complex herbergt nu het stadsmuseum Antonín Sova, ter herinnering aan de in Pacov geboren dichter. Vlakbij staat de dekenale Sint-Michaëlskerk, met gotische wortels en fraaie details. Pacov heeft ook een bijzonder sportverleden: op het circuit werd in 1906 een internationale motorrace gehouden. Daarmee hoort de stad bij de vroege locaties van de motorsport. Een wandeling verbindt kasteelarchitectuur, religieuze monumenten en snelheid."}}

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
    (region ? '<a href="/' + lang + escapeHtml(region.route) + '">' + escapeHtml(regionName) + '</a>' :
      '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Pacov</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Pacov',
      alternateName: ['Pacov'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.4707639, longitude: 15.0016778 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vysočina Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/vysocina') },
        { '@type': 'ListItem', position: 3, name: 'Pacov', item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pacov</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
