import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/reichenau-an-der-rax'
const DESTINATION_ID = 'at-reichenau-an-der-rax'
const CENTER = { lat: '47.699850', lon: '15.838890', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Reichenau_an_der_Rax_-_Schloss.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Reichenau_an_der_Rax_-_Schloss.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 3937,
  height: 2784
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
    "title": "Reichenau an der Rax – zámek, letní tradice a alpská kultura | Europe Explorer",
    "description": "Objevte Reichenau an der Rax, historické letovisko pod masivem Rax se středověkým zámkem, kulturními festivaly a hornickou minulostí.",
    "kicker": "Kde se alpská krajina potkává s kulturní historií",
    "lead": "Pod masivem Rax vyrostlo letovisko, jehož příběh spojuje středověký zámek, hornickou minulost a vídeňskou tradici letních pobytů.",
    "support": "Na mapě Europe Exploreru prozkoumejte zámek Reichenau, historické centrum i údolí pod masivem Rax.",
    "cta": "Prozkoumat Reichenau na mapě",
    "storyTitle": "Od hornického údolí k letnímu kulturnímu salonu",
    "factLabel": "Věděli jste?",
    "fact": "Počátky zámku Reichenau sahají do konce 12. století.",
    "imageAlt": "Zámek Reichenau an der Rax s výraznou věží a historickým průčelím",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Reichenau leží v údolí řeky Schwarza pod masivem Rax a jeho dnešní podobu utvářelo několik epoch. Zámek Reichenau, jehož počátky sahají do konce 12. století, sloužil jako panské sídlo i správní centrum; dnes hostí výstavy a kulturní akce. V okolních horách se po staletí těžily suroviny a hornická minulost patří k méně známým vrstvám místního příběhu. V 19. století přivedla železnice a obliba letních pobytů do údolí vídeňskou společnost, umělce i návštěvníky hledající čistý horský vzduch. Reichenau se proměnilo v elegantní letovisko s vilami, parky a kulturním životem. Tradici dnes připomínají zámek, festivaly i blízká lanovka na Rax, která otevírá vysokohorskou krajinu. Také dnes zůstává přirozenou branou do hor a místem setkávání místní kultury s alpskou přírodou."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Reichenau an der Rax – Schloss, Sommerfrische und alpine Kultur | Europe Explorer",
    "description": "Entdecken Sie Reichenau an der Rax mit seinem mittelalterlichen Schloss, der Sommerfrische-Tradition und dem Raxmassiv.",
    "kicker": "Wo alpine Landschaft auf Kulturgeschichte trifft",
    "lead": "Am Fuß des Raxmassivs verbindet Reichenau ein mittelalterliches Schloss mit Bergbaugeschichte und der Wiener Sommerfrische-Tradition.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Schloss Reichenau, den Ortskern und das Tal am Raxmassiv.",
    "cta": "Reichenau auf der Karte entdecken",
    "storyTitle": "Vom Bergbauort zum kulturellen Sommerfrischeziel",
    "factLabel": "Schon gewusst?",
    "fact": "Die Geschichte von Schloss Reichenau reicht bis ins späte 12. Jahrhundert zurück.",
    "imageAlt": "Schloss Reichenau an der Rax mit seinem markanten Turm und historischen Gebäudeflügeln",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Reichenau liegt im Tal der Schwarza am Fuß des Raxmassivs. Seine Geschichte verbindet Bergbau, Adelssitz und die Entwicklung eines beliebten Sommerfrischeortes. Schloss Reichenau geht auf das späte 12. Jahrhundert zurück und diente als Herrschaftssitz und Verwaltungsmittelpunkt. Heute beherbergt es Ausstellungen und Kulturveranstaltungen. Im 19. Jahrhundert erleichterten neue Verkehrsverbindungen den Besuch aus Wien. Künstler und Erholungssuchende entdeckten das milde Bergklima und machten Reichenau zu einem eleganten Sommeraufenthaltsort mit Villen, Gärten und regem Kulturleben. Die Festspiele, das Schloss und die nahe Rax-Seilbahn führen diese Verbindung von Kultur und Bergen bis heute fort."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Reichenau an der Rax – historic castle and Alpine summer retreat | Europe Explorer",
    "description": "Explore Reichenau an der Rax, an Alpine retreat beneath the Rax massif with a medieval castle, cultural festivals and mining heritage.",
    "kicker": "Where Alpine scenery meets a rich cultural past",
    "lead": "Beneath the Rax massif, Reichenau blends a medieval castle, mining heritage and the summer retreat tradition of Vienna’s visitors.",
    "support": "Explore Schloss Reichenau, the village centre and the valley beneath the Rax massif on the Europe Explorer map.",
    "cta": "Explore Reichenau on the map",
    "storyTitle": "From mining valley to cultural summer retreat",
    "factLabel": "Did you know?",
    "fact": "The origins of Schloss Reichenau date back to the late twelfth century.",
    "imageAlt": "Schloss Reichenau an der Rax, showing its historic façade and distinctive corner tower",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Reichenau lies in the Schwarza valley beneath the Rax massif, where mining history, aristocratic heritage and Alpine leisure culture meet. Schloss Reichenau dates back to the late twelfth century and served as a manor and administrative centre. Today it hosts exhibitions and cultural events. Mining shaped nearby communities for centuries, a less familiar chapter alongside the region’s mountain scenery. During the nineteenth century, improved transport brought visitors from Vienna into the valley. Artists and summer guests came for the clear air and cooler climate, turning Reichenau into a fashionable retreat of villas, gardens and cultural life. Today, the village remains a gateway to the mountains and a meeting place for local culture and Alpine nature."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Reichenau an der Rax – castillo histórico y veraneo alpino | Europe Explorer",
    "description": "Descubre Reichenau an der Rax, un destino alpino con castillo medieval, festivales culturales y tradición de veraneo.",
    "kicker": "Donde el paisaje alpino se une a la historia cultural",
    "lead": "A los pies del macizo de Rax, Reichenau combina un castillo medieval, pasado minero y la tradición vacacional de Viena.",
    "support": "Explora el castillo de Reichenau, el centro del pueblo y el valle bajo el macizo de Rax en el mapa de Europe Explorer.",
    "cta": "Explorar Reichenau en el mapa",
    "storyTitle": "De valle minero a destino cultural de verano",
    "factLabel": "¿Sabías que…?",
    "fact": "Los orígenes del castillo de Reichenau se remontan a finales del siglo XII.",
    "imageAlt": "Castillo de Reichenau an der Rax con su fachada histórica y torre angular",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Reichenau se encuentra en el valle del río Schwarza, al pie del macizo de Rax. Su historia reúne minería, patrimonio señorial y cultura alpina de veraneo. El castillo de Reichenau tiene sus orígenes a finales del siglo XII y fue residencia señorial y centro administrativo antes de convertirse en sede de exposiciones y actos culturales. En el siglo XIX, las mejores conexiones acercaron el valle a los visitantes de Viena. Artistas y viajeros acudían en busca de aire puro y temperaturas suaves, y Reichenau se transformó en un elegante lugar de veraneo con villas, jardines y actividad cultural. Hoy, el castillo, los festivales y el cercano teleférico de Rax mantienen vivo el vínculo entre cultura y montaña."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Reichenau an der Rax – château historique et villégiature alpine | Europe Explorer",
    "description": "Découvrez Reichenau an der Rax, station alpine au pied du Rax, entre château médiéval, festivals culturels et passé minier.",
    "kicker": "Quand les paysages alpins rencontrent l’histoire culturelle",
    "lead": "Au pied du massif du Rax, Reichenau associe château médiéval, héritage minier et tradition viennoise de villégiature estivale.",
    "support": "Explorez le château de Reichenau, le centre du village et la vallée au pied du Rax sur la carte Europe Explorer.",
    "cta": "Explorer Reichenau sur la carte",
    "storyTitle": "D’une vallée minière à une villégiature culturelle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les origines du château de Reichenau remontent à la fin du XIIe siècle.",
    "imageAlt": "Le château de Reichenau an der Rax et sa façade historique avec une tour d’angle",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Reichenau s’étend dans la vallée de la Schwarza, au pied du massif du Rax. Son histoire associe exploitation minière, résidence seigneuriale et villégiature alpine. Le château remonte à la fin du XIIe siècle. Il fut siège seigneurial et centre administratif, avant d’accueillir aujourd’hui expositions et manifestations culturelles. Au XIXe siècle, l’amélioration des transports rapprocha la vallée de Vienne. Artistes et estivants vinrent chercher l’air pur et la fraîcheur des hauteurs. Reichenau devint une élégante station de séjour, avec villas, jardins et vie culturelle. Le château, les festivals et le téléphérique du Rax perpétuent ce dialogue entre culture et montagne. Aujourd’hui encore, le village ouvre la voie vers les montagnes et fait dialoguer culture locale et nature alpine."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Reichenau an der Rax – castello storico e villeggiatura alpina | Europe Explorer",
    "description": "Scopri Reichenau an der Rax, località alpina ai piedi del Rax con castello medievale, festival culturali e storia mineraria.",
    "kicker": "Dove il paesaggio alpino incontra la storia culturale",
    "lead": "Ai piedi del massiccio del Rax, Reichenau unisce un castello medievale, il passato minerario e la tradizione delle vacanze estive viennesi.",
    "support": "Esplora il castello di Reichenau, il centro del paese e la valle ai piedi del Rax sulla mappa Europe Explorer.",
    "cta": "Esplora Reichenau sulla mappa",
    "storyTitle": "Da valle mineraria a località culturale estiva",
    "factLabel": "Lo sapevi?",
    "fact": "Le origini del castello di Reichenau risalgono alla fine del XII secolo.",
    "imageAlt": "Il castello di Reichenau an der Rax con la facciata storica e la caratteristica torre angolare",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Reichenau sorge nella valle della Schwarza, ai piedi del massiccio del Rax. La sua storia intreccia attività mineraria, residenza signorile e villeggiatura alpina. Il castello risale alla fine del XII secolo e fu sede signorile e centro amministrativo; oggi ospita mostre ed eventi culturali. Nel XIX secolo collegamenti più agevoli avvicinarono la valle a Vienna. Artisti e ospiti estivi arrivarono in cerca di aria pulita e temperature miti, trasformando Reichenau in un’elegante località con ville, giardini e vivace attività culturale. Il castello, i festival e la vicina funivia del Rax mantengono vivo il legame tra cultura e montagna. La mostra permanente racconta il percorso dal passato minerario della regione alla sua fama di luogo di villeggiatura e festival."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Reichenau an der Rax – historisch kasteel en Alpenzomerverblijf | Europe Explorer",
    "description": "Ontdek Reichenau an der Rax, een Alpenplaats met een middeleeuws kasteel, culturele festivals en een mijnbouwverleden.",
    "kicker": "Waar Alpenlandschap en cultuurgeschiedenis samenkomen",
    "lead": "Aan de voet van het Raxmassief verbindt Reichenau een middeleeuws kasteel, mijnbouwgeschiedenis en de Weense traditie van zomervakanties.",
    "support": "Verken Schloss Reichenau, het dorpscentrum en het dal onder het Raxmassief op de Europe Explorer-kaart.",
    "cta": "Ontdek Reichenau op de kaart",
    "storyTitle": "Van mijnbouwdal tot culturele zomerbestemming",
    "factLabel": "Wist je dat?",
    "fact": "De oorsprong van Schloss Reichenau gaat terug tot het einde van de twaalfde eeuw.",
    "imageAlt": "Schloss Reichenau an der Rax met de historische gevel en markante hoektoren",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Reichenau ligt in het dal van de Schwarza, aan de voet van het Raxmassief. De geschiedenis verbindt mijnbouw, adellijk erfgoed en de opkomst van een geliefd zomerverblijf. Schloss Reichenau dateert uit het einde van de twaalfde eeuw en diende als landgoed en bestuurscentrum. Tegenwoordig vinden er tentoonstellingen en culturele evenementen plaats. In de negentiende eeuw maakten betere verbindingen het dal toegankelijker vanuit Wenen. Kunstenaars en zomergasten kwamen voor de frisse lucht en het milde bergklimaat. Reichenau groeide uit tot een elegante vakantieplaats met villa’s, tuinen en een levendig cultureel leven. Het kasteel, de festivals en de nabijgelegen Rax-kabelbaan houden de band tussen cultuur en bergen levend."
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
  const breadcrumb = '<nav aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Reichenau an der Rax</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Reichenau an der Rax', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem', position:2, name:t.region, item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem', position:3, name:'Reichenau an der Rax', item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.record_status === 'active' && ['source_implemented','published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = landmarks.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = landmarks.length ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + (lang === 'cs' ? 'Památky a místa v Reichenau an der Raxu' : lang === 'de' ? 'Sehenswürdigkeiten und Orte in Reichenau an der Rax' : lang === 'en' ? 'Landmarks and places in Reichenau an der Rax' : lang === 'es' ? 'Monumentos y lugares de Reichenau an der Rax' : lang === 'fr' ? 'Monuments et lieux de Reichenau an der Rax' : lang === 'it' ? 'Monumenti e luoghi di Reichenau an der Rax' : 'Bezienswaardigheden en plekken in Reichenau an der Rax') + '</h2><div class="landmark-grid">' + landmarkCards + '</div></section>' : ''
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Reichenau an der Rax</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async" width="${PHOTO.width}" height="${PHOTO.height}"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
