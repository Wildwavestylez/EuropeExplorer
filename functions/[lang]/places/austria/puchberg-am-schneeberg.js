import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/puchberg-am-schneeberg'
const DESTINATION_ID = 'at-puchberg-am-schneeberg'
const CENTER = { lat: '47.789560', lon: '15.912410', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Puchberg_am_Schneeberg.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Puchberg_am_Schneeberg.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4134,
  height: 2918
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Puchberg am Schneeberg – horská obec pod nejvyšším vrcholem Dolního Rakouska | Europe Explorer",
    "description": "Objevte Puchberg am Schneeberg: historické horské letovisko, zříceninu hradu a výchozí stanici ozubnicové železnice na Schneeberg.",
    "kicker": "Horská obec, odkud vede cesta na Schneeberg",
    "lead": "Pod nejvyšším vrcholem Dolního Rakouska leží Puchberg, někdejší klimatické letovisko a výchozí bod slavné ozubnicové železnice do hor.",
    "support": "Na mapě Europe Exploreru prozkoumejte centrum Puchbergu, jeho historická místa i horskou krajinu pod Schneebergem.",
    "cta": "Prozkoumat Puchberg na mapě",
    "storyTitle": "Železnice, která přivedla návštěvníky do hor",
    "factLabel": "Věděli jste?",
    "fact": "Ozubnicová železnice z Puchbergu na Hochschneeberg byla otevřena ve dvou etapách v roce 1897.",
    "imageAlt": "Pohled na Puchberg am Schneeberg s horským masivem Schneeberg v pozadí",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Puchberg leží v údolí pod Schneebergem, nejvyšším horským masivem Dolního Rakouska. Dlouho tu převládalo zemědělství a život se řídil rytmem horské krajiny. V 19. století si zdejší čistý vzduch a výhledy oblíbili návštěvníci z Vídně. Z obce se postupně stalo letní a klimatické letovisko; vznikaly vily, promenády i zázemí pro výlety. Rozhodující impuls přinesla železnice: trať z Wiener Neustadtu dorazila do Puchbergu v dubnu 1897 a ozubnicová dráha pokračovala na Hochschneeberg. Její dvě horské části byly otevřeny v létě téhož roku a dodnes patří k nejznámějším cestám do alpského světa. Ve vsi připomínají starší dějiny zřícenina hradu Puchberg a farní kostel sv. Víta. Puchberg tak spojuje živou obec, lázeňskou minulost a železniční bránu k horám."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Puchberg am Schneeberg – Bergort und Tor zum Schneeberg | Europe Explorer",
    "description": "Entdecken Sie Puchberg am Schneeberg: einen historischen Luftkurort mit Burgruine und Ausgangspunkt der traditionsreichen Zahnradbahn.",
    "kicker": "Ein Bergort am Tor zum Schneeberg",
    "lead": "Am Fuß des höchsten Bergmassivs Niederösterreichs liegt Puchberg – ein ehemaliger Luftkurort und Ausgangspunkt der berühmten Zahnradbahn.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Ortskern, historische Orte und die Berglandschaft am Schneeberg.",
    "cta": "Puchberg auf der Karte entdecken",
    "storyTitle": "Die Bahn, die Gäste in die Berge brachte",
    "factLabel": "Schon gewusst?",
    "fact": "Die Zahnradbahn von Puchberg zum Hochschneeberg wurde 1897 in zwei Abschnitten eröffnet.",
    "imageAlt": "Blick auf Puchberg am Schneeberg mit dem Schneebergmassiv im Hintergrund",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Puchberg liegt am Fuß des Schneebergs, des höchsten Bergmassivs Niederösterreichs. Lange prägten Landwirtschaft und die Berglandschaft den Alltag. Im 19. Jahrhundert entdeckten Besucher aus Wien die klare Luft und die Aussicht; Puchberg wurde zum beliebten Sommerfrische- und Luftkurort. Die Eisenbahn veränderte den Ort: Im April 1897 erreichte die Strecke aus Wiener Neustadt Puchberg, danach führte die Zahnradbahn weiter zum Hochschneeberg. Beide Bergabschnitte wurden im Sommer eröffnet und bieten einen besonderen Zugang zur alpinen Welt. Im Ort erinnern die Burgruine Puchberg und die Pfarrkirche St. Vitus an die ältere Ortsgeschichte. So verbindet die Marktgemeinde ihre lebendige Gegenwart mit der Atmosphäre eines historischen Erholungsortes und einer traditionsreichen Bergbahn."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Puchberg am Schneeberg – an Alpine village and railway gateway | Europe Explorer",
    "description": "Explore Puchberg am Schneeberg, a historic mountain resort beneath Lower Austria’s highest peak and the starting point of its famous rack railway.",
    "kicker": "An Alpine village at the gateway to the Schneeberg",
    "lead": "Beneath Lower Austria’s highest mountain massif, Puchberg blends a former health resort with the historic railway route into the high Alps.",
    "support": "Explore Puchberg’s village centre, historic places and the mountain landscape beneath the Schneeberg on the Europe Explorer map.",
    "cta": "Explore Puchberg on the map",
    "storyTitle": "The railway that brought visitors to the mountains",
    "factLabel": "Did you know?",
    "fact": "The rack railway from Puchberg to Hochschneeberg opened in two stages in 1897.",
    "imageAlt": "View of Puchberg am Schneeberg with the Schneeberg massif rising behind the village",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Puchberg lies beneath the Schneeberg, the highest mountain massif in Lower Austria. For generations, farming shaped life in this Alpine valley. In the nineteenth century, visitors from Vienna discovered its clean air and mountain scenery, and Puchberg became a popular summer retreat and health resort. The railway transformed the village: the line from Wiener Neustadt arrived in April 1897, followed by a rack railway climbing towards Hochschneeberg. Both mountain sections opened that summer and remain a remarkable gateway to the high Alps. In the village, the ruins of Puchberg Castle and the parish church of St Vitus recall local history. Today, Puchberg combines a living market town with the memory of a traditional holiday resort and a historic mountain railway."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Puchberg am Schneeberg – un pueblo alpino a los pies del Schneeberg | Europe Explorer",
    "description": "Descubre Puchberg am Schneeberg, antiguo balneario de montaña y punto de partida del histórico tren cremallera al Schneeberg.",
    "kicker": "Un pueblo alpino a las puertas del Schneeberg",
    "lead": "Al pie del macizo más alto de Baja Austria, Puchberg combina el recuerdo de un balneario histórico con el ferrocarril que asciende a los Alpes.",
    "support": "Explora en el mapa de Europe Explorer el centro de Puchberg, sus lugares históricos y el paisaje montañoso del Schneeberg.",
    "cta": "Explorar Puchberg en el mapa",
    "storyTitle": "El ferrocarril que acercó las montañas a los viajeros",
    "factLabel": "¿Sabías que…?",
    "fact": "El tren cremallera de Puchberg a Hochschneeberg se inauguró en dos etapas durante 1897.",
    "imageAlt": "Vista de Puchberg am Schneeberg con el macizo del Schneeberg al fondo",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Puchberg se encuentra al pie del Schneeberg, el macizo montañoso más alto de Baja Austria. Durante generaciones, la agricultura marcó la vida en este valle alpino. En el siglo XIX, visitantes de Viena descubrieron su aire limpio y sus paisajes, y la localidad se convirtió en un destino estival y balneario climático. El ferrocarril transformó el pueblo: la línea de Wiener Neustadt llegó en abril de 1897 y después el tren cremallera continuó hacia Hochschneeberg. Ambos tramos de montaña se inauguraron aquel verano y siguen siendo una entrada singular al mundo alpino. Las ruinas del castillo de Puchberg y la iglesia parroquial de San Vito evocan la historia local. Hoy conviven aquí una comunidad viva, la memoria de un antiguo lugar de veraneo y una histórica puerta ferroviaria a las montañas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Puchberg am Schneeberg – village alpin au pied du Schneeberg | Europe Explorer",
    "description": "Découvrez Puchberg am Schneeberg, ancienne station climatique et point de départ du train à crémaillère historique vers le Schneeberg.",
    "kicker": "Un village alpin aux portes du Schneeberg",
    "lead": "Au pied du plus haut massif de Basse-Autriche, Puchberg associe le souvenir d’une station climatique et une voie ferrée vers la haute montagne.",
    "support": "Explorez sur la carte Europe Explorer le centre de Puchberg, ses lieux historiques et les paysages du Schneeberg.",
    "cta": "Explorer Puchberg sur la carte",
    "storyTitle": "Le train qui a ouvert la montagne aux voyageurs",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le train à crémaillère reliant Puchberg à Hochschneeberg a été inauguré en deux étapes en 1897.",
    "imageAlt": "Vue de Puchberg am Schneeberg avec le massif du Schneeberg en arrière-plan",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Puchberg se trouve au pied du Schneeberg, le plus haut massif de Basse-Autriche. Longtemps, l’agriculture a rythmé la vie de cette vallée alpine. Au XIXe siècle, les visiteurs venus de Vienne découvrent son air pur et ses panoramas ; le village devient une destination estivale et une station climatique. Le chemin de fer transforme le lieu : la ligne venant de Wiener Neustadt atteint Puchberg en avril 1897, puis une crémaillère monte vers Hochschneeberg. Les deux sections ouvrent durant le même été et offrent un accès remarquable à l’univers alpin. Dans le village, les ruines du château de Puchberg et l’église paroissiale Saint-Vitus témoignent de son histoire. Puchberg associe aujourd’hui une commune vivante, le souvenir d’une villégiature et une porte ferroviaire vers la montagne."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Puchberg am Schneeberg – un paese alpino ai piedi dello Schneeberg | Europe Explorer",
    "description": "Scopri Puchberg am Schneeberg, antica località climatica e punto di partenza della storica ferrovia a cremagliera verso lo Schneeberg.",
    "kicker": "Un paese alpino alle porte dello Schneeberg",
    "lead": "Ai piedi del massiccio più alto della Bassa Austria, Puchberg unisce il passato di località climatica alla storica ferrovia di montagna.",
    "support": "Esplora sulla mappa Europe Explorer il centro di Puchberg, i luoghi storici e il paesaggio montano dello Schneeberg.",
    "cta": "Esplora Puchberg sulla mappa",
    "storyTitle": "La ferrovia che portò i viaggiatori in montagna",
    "factLabel": "Lo sapevi?",
    "fact": "La ferrovia a cremagliera da Puchberg a Hochschneeberg fu inaugurata in due tappe nel 1897.",
    "imageAlt": "Veduta di Puchberg am Schneeberg con il massiccio dello Schneeberg sullo sfondo",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Puchberg sorge ai piedi dello Schneeberg, il massiccio montuoso più alto della Bassa Austria. Per generazioni l’agricoltura ha scandito la vita di questa valle alpina. Nell’Ottocento i visitatori da Vienna scoprirono l’aria limpida e i panorami, trasformando il paese in una rinomata località estiva e climatica. La ferrovia cambiò il luogo: la linea da Wiener Neustadt raggiunse Puchberg nell’aprile 1897 e la cremagliera proseguì verso Hochschneeberg. I due tratti montani furono inaugurati nella stessa estate e aprono la strada al mondo alpino. Nel paese, le rovine del castello di Puchberg e la chiesa parrocchiale di San Vito raccontano la storia locale. Oggi Puchberg unisce una comunità viva, la memoria di una località di villeggiatura e una porta ferroviaria verso le montagne."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Puchberg am Schneeberg – bergdorp aan de voet van de Schneeberg | Europe Explorer",
    "description": "Ontdek Puchberg am Schneeberg, een historisch luchtkuuroord en vertrekpunt van de beroemde tandradbaan naar de Schneeberg.",
    "kicker": "Een bergdorp aan de poort naar de Schneeberg",
    "lead": "Aan de voet van het hoogste bergmassief van Neder-Oostenrijk ligt Puchberg, een voormalig kuuroord en vertrekpunt van de historische bergspoorlijn.",
    "support": "Verken op de Europe Explorer-kaart het dorpscentrum, historische plekken en het berglandschap onder de Schneeberg.",
    "cta": "Ontdek Puchberg op de kaart",
    "storyTitle": "De spoorlijn die bezoekers naar de bergen bracht",
    "factLabel": "Wist je dat?",
    "fact": "De tandradbaan van Puchberg naar Hochschneeberg werd in twee etappes geopend in 1897.",
    "imageAlt": "Uitzicht op Puchberg am Schneeberg met het Schneebergmassief op de achtergrond",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Puchberg ligt aan de voet van de Schneeberg, het hoogste bergmassief van Neder-Oostenrijk. Generaties lang bepaalde de landbouw het leven in dit Alpendal. In de negentiende eeuw ontdekten bezoekers uit Wenen de zuivere lucht en vergezichten; het dorp werd een geliefde zomerbestemming en een luchtkuuroord. De spoorweg veranderde de plaats: de lijn vanuit Wiener Neustadt bereikte Puchberg in april 1897, waarna de tandradbaan verder klom naar Hochschneeberg. Beide bergtrajecten werden die zomer geopend en vormen een toegang tot de alpiene wereld. In het dorp vertellen de kasteelruïne Puchberg en de parochiekerk van Sint-Vitus over de lokale geschiedenis. Vandaag verbindt Puchberg een levendige gemeente met de herinnering aan een vakantieoord en een historische spoorwegpoort naar de bergen."
  }
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function typeLabel(type, lang) {
  const labels = {
    cs:{city:'Město',landmark:'Památka',museum:'Muzeum',natural_place:'Přírodní místo',other:'Místo k objevování'},
    de:{city:'Stadt',landmark:'Sehenswürdigkeit',museum:'Museum',natural_place:'Naturort',other:'Ort zum Entdecken'},
    en:{city:'City',landmark:'Landmark',museum:'Museum',natural_place:'Natural place',other:'Place to discover'},
    es:{city:'Ciudad',landmark:'Monumento',museum:'Museo',natural_place:'Lugar natural',other:'Lugar por descubrir'},
    fr:{city:'Ville',landmark:'Monument',museum:'Musée',natural_place:'Site naturel',other:'Lieu à découvrir'},
    it:{city:'Città',landmark:'Monumento',museum:'Museo',natural_place:'Luogo naturale',other:'Luogo da scoprire'},
    nl:{city:'Stad',landmark:'Bezienswaardigheid',museum:'Museum',natural_place:'Natuurgebied',other:'Plek om te ontdekken'}
  }
  return (labels[lang] || labels.en)[type] || (labels[lang] || labels.en).other
}
function renderRelatedCards(items, lang) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, lang)) + '</span><span class="related-distance">' + escapeHtml(LANGS[lang].distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Puchberg am Schneeberg</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Puchberg am Schneeberg', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem', position:2, name:t.region, item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem', position:3, name:'Puchberg am Schneeberg', item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang)
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}"><meta property="og:image:alt" content="\${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}"><meta name="twitter:image:alt" content="\${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">\${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Puchberg am Schneeberg</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="\${escapeHtml(mapUrl(lang))}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async" width="\${PHOTO.width}" height="\${PHOTO.height}"><figcaption class="photo-credit">Photo: \${escapeHtml(PHOTO.author)} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p class="story-text">\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">\${escapeHtml(t.tag)}</p><h2 id="related-title">\${escapeHtml(t.relatedHeading)}</h2><p>\${escapeHtml(t.relatedIntro)}</p><div class="related-grid">\${relatedCards}</div><a class="region-back" href="/\${lang}\${REGION_PATH}">\${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">\${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
