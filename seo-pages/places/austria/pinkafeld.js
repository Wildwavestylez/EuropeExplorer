import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

// Standalone Pinkafeld city page; global nearest-eight discovery, no parent-city or local landmark cluster.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/pinkafeld'
const DESTINATION_ID = 'at-pinkafeld'
const CENTER = { lat: '47.372028', lon: '16.124413', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/burgenland'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Pinkafeld_-_Town_hall_%2801%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pinkafeld_-_Town_hall_(01).jpg',
  author: 'Steindy',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 3000,
  height: 2000
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Pinkafeld – historické město soukeníků a řemesel v Burgenlandsku | Europe Explorer",
    "description": "Poznejte Pinkafeld v jižním Burgenlandsku: město s písemnou historií od roku 860, starou radnicí, městským muzeem a textilním dědictvím.",
    "kicker": "Město s tisíciletou pamětí a řemeslnou tradicí",
    "lead": "Pinkafeld spojuje raně středověké kořeny, privilegia někdejšího tržního města a příběh soukenictví, které formovalo hospodářství jižního Burgenlandska.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum Pinkafeldu a místa, která připomínají jeho městské, kulturní i řemeslné dědictví.",
    "cta": "Prozkoumat Pinkafeld na mapě",
    "storyTitle": "Od statku ad Peinicahu k městu soukeníků",
    "factLabel": "Věděli jste?",
    "fact": "Pinkafeld je písemně doložen už roku 860.",
    "imageAlt": "Radnice v Pinkafeldu, historická budova v centru města.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Burgenlandska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Pinkafeld leží v údolí horní Pinky na jižním okraji Burgenlandska. Nejstarší písemná zmínka pochází z roku 860: Ludvík Němec tehdy daroval salcburskému arcibiskupství statek „ad Peinicahu“, spojovaný s dnešním městem. Ve středověku se sídlo stalo hospodářským centrem panství Bernstein. Roku 1289 bylo během konfliktu s Güssingem zničeno, ale ve 14. století získalo tržní privilegia a roku 1397 také rozsáhlou samosprávu včetně soudního a tržního práva. Později se prosadili soukeníci a řemeslníci. Staré městské muzeum sídlí v domě ze 17. století, který sloužil jako soud i radnice. Dnes připomíná archeologii, církevní dějiny, hasičství i textilní výrobu, jež kdysi patřila k pilířům místní ekonomiky."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Pinkafeld – Geschichte, Tuchmacher und Handwerk im Südburgenland | Europe Explorer",
    "description": "Entdecken Sie Pinkafeld im Südburgenland: urkundlich seit 860 erwähnt, mit historischem Rathaus, Stadtmuseum und Textilerbe.",
    "kicker": "Eine Stadt mit langer Geschichte und Handwerkstradition",
    "lead": "Pinkafeld verbindet frühmittelalterliche Wurzeln, die Privilegien eines historischen Marktes und die Tuchmacherei, die das Südburgenland prägte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das historische Zentrum und Orte, die Pinkafelds Stadt-, Kultur- und Handwerksgeschichte erzählen.",
    "cta": "Pinkafeld auf der Karte entdecken",
    "storyTitle": "Vom Gut ad Peinicahu zur Tuchmacherstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Pinkafeld ist bereits seit 860 urkundlich belegt.",
    "imageAlt": "Das Rathaus von Pinkafeld, ein historisches Gebäude im Stadtzentrum.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück ins Burgenland",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Pinkafeld liegt im Tal der oberen Pinka im Südburgenland. Erstmals erwähnt wurde der Ort 860, als Ludwig der Deutsche das Gut „ad Peinicahu“ dem Erzbistum Salzburg schenkte. Im Mittelalter wurde Pinkafeld zum wirtschaftlichen Mittelpunkt der Herrschaft Bernstein. 1289 zerstörte die Güssinger Fehde den Ort. Im 14. Jh. folgten Marktprivilegien; 1397 erhielt Pinkafeld eigene Gerichtsbarkeit sowie Markt- und Mautrechte. Später prägten Tuchmacher und Handwerker das Wirtschaftsleben. Das Stadtmuseum befindet sich in einem Bau aus dem 17. Jahrhundert, der einst als Landgericht und Rathaus diente. Seine Sammlungen zeigen Archäologie, Kirchen- und Garnisonsgeschichte, Feuerwehrwesen und Textilproduktion – Gewerbe, die Pinkafeld zu einem wichtigen Industriestandort des Südburgenlands machten."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Pinkafeld – historic market town and textile heritage | Europe Explorer",
    "description": "Discover Pinkafeld in southern Burgenland: recorded since 860, with a historic town hall, local museum and a rich textile past.",
    "kicker": "A town shaped by centuries of craft and history",
    "lead": "Pinkafeld brings together early medieval roots, the privileges of a historic market town and the clothmaking tradition that shaped southern Burgenland.",
    "support": "Explore Pinkafeld’s historic centre and places revealing its civic, cultural and craft heritage on the Europe Explorer map.",
    "cta": "Explore Pinkafeld on the map",
    "storyTitle": "From ad Peinicahu to a town of clothmakers",
    "factLabel": "Did you know?",
    "fact": "Pinkafeld appears in written records as early as 860.",
    "imageAlt": "Pinkafeld town hall, a historic civic building in the town centre.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Burgenland",
    "tag": "DISCOVERY MAP",
    "story": "Pinkafeld lies in the upper Pinka Valley in southern Burgenland. It was first recorded in 860, when Louis the German granted the estate “ad Peinicahu” to the Archbishopric of Salzburg. In the Middle Ages, it became an economic centre of the Bernstein lordship. The settlement was destroyed during the Güssing conflict in 1289. Market privileges followed in the 14th century; in 1397, Pinkafeld gained its own courts, market and toll rights. Clothmakers and craftspeople later shaped local prosperity. The town museum occupies a seventeenth-century building once used as a manor court and town hall. Its collections explore archaeology, religious and military history, firefighting and textile production—the trades that helped make Pinkafeld an important industrial centre in southern Burgenland."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Pinkafeld – historia, artesanía y tradición textil | Europe Explorer",
    "description": "Descubre Pinkafeld, en el sur de Burgenland: documentada desde 860, con ayuntamiento histórico, museo local y pasado textil.",
    "kicker": "Una ciudad marcada por siglos de historia y artesanía",
    "lead": "Pinkafeld reúne raíces altomedievales, los privilegios de una antigua villa de mercado y la tradición textil que marcó el sur de Burgenland.",
    "support": "Explora el centro histórico y los lugares que cuentan el patrimonio cívico, cultural y artesanal de Pinkafeld en el mapa de Europe Explorer.",
    "cta": "Explorar Pinkafeld en el mapa",
    "storyTitle": "De ad Peinicahu a la ciudad de los tejedores",
    "factLabel": "¿Sabías que…?",
    "fact": "Pinkafeld aparece en documentos escritos ya en el año 860.",
    "imageAlt": "El ayuntamiento de Pinkafeld, edificio histórico del centro urbano.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Burgenland",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Pinkafeld se encuentra en el valle alto del río Pinka, en el sur de Burgenland. Su primera mención escrita data de 860, cuando Luis el Germánico donó la finca «ad Peinicahu» al arzobispado de Salzburgo. En la Edad Media fue centro económico del señorío de Bernstein. El asentamiento fue destruido durante el conflicto de Güssing en 1289. En el siglo XIV obtuvo privilegios de mercado y, en 1397, derechos propios de justicia, comercio y peaje. Más tarde, los tejedores y artesanos impulsaron su prosperidad. El museo municipal ocupa un edificio del siglo XVII que fue tribunal señorial y ayuntamiento. Sus colecciones recorren la arqueología, la historia religiosa y militar, los bomberos y la industria textil que convirtió a Pinkafeld en un centro industrial destacado del sur de Burgenland."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Pinkafeld – histoire, artisanat et héritage textile | Europe Explorer",
    "description": "Découvrez Pinkafeld, au sud du Burgenland : attestée depuis 860, avec hôtel de ville historique, musée et passé textile.",
    "kicker": "Une ville façonnée par l’histoire et les métiers d’art",
    "lead": "Pinkafeld associe des origines médiévales, les privilèges d’un ancien bourg marchand et la tradition drapière qui marqua le sud du Burgenland.",
    "support": "Explorez le centre historique de Pinkafeld et les lieux qui racontent son patrimoine civique, culturel et artisanal sur la carte Europe Explorer.",
    "cta": "Explorer Pinkafeld sur la carte",
    "storyTitle": "Du domaine ad Peinicahu à la ville des drapiers",
    "factLabel": "Le saviez-vous ?",
    "fact": "Pinkafeld est attestée dans les écrits dès l’année 860.",
    "imageAlt": "L’hôtel de ville de Pinkafeld, bâtiment historique du centre.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour au Burgenland",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Pinkafeld se situe dans la haute vallée de la Pinka, au sud du Burgenland. Sa première mention date de 860, lorsque Louis le Germanique donna le domaine « ad Peinicahu » à l’archevêché de Salzbourg. Au Moyen Âge, elle devint un centre économique de la seigneurie de Bernstein. Le bourg fut détruit pendant le conflit de Güssing en 1289. Des privilèges de marché suivirent au XIVe siècle ; en 1397, Pinkafeld obtint ses propres droits de justice, de marché et de péage. Drapiers et artisans firent ensuite sa prospérité. Le musée municipal occupe un bâtiment du XVIIe siècle jadis tribunal seigneurial et hôtel de ville. Ses collections évoquent l’archéologie, les histoires religieuse et militaire, les pompiers et l’industrie textile, qui fit de Pinkafeld un centre industriel du sud du Burgenland."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Pinkafeld – storia, artigianato e tradizione tessile | Europe Explorer",
    "description": "Scopri Pinkafeld nel Burgenland meridionale: documentata dall’860, con municipio storico, museo cittadino e passato tessile.",
    "kicker": "Una città segnata da storia e tradizione artigiana",
    "lead": "Pinkafeld unisce origini altomedievali, privilegi dell’antico borgo di mercato e la tradizione tessile che ha segnato il Burgenland meridionale.",
    "support": "Esplora il centro storico e i luoghi che raccontano il patrimonio civico, culturale e artigiano di Pinkafeld sulla mappa Europe Explorer.",
    "cta": "Esplora Pinkafeld sulla mappa",
    "storyTitle": "Da ad Peinicahu alla città dei tessitori",
    "factLabel": "Lo sapevi?",
    "fact": "Pinkafeld è documentata per iscritto già nell’anno 860.",
    "imageAlt": "Il municipio di Pinkafeld, edificio storico nel centro della città.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna al Burgenland",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Pinkafeld sorge nell’alta valle della Pinka, nel Burgenland meridionale. La prima menzione scritta risale all’860, quando Ludovico il Germanico donò la tenuta «ad Peinicahu» all’arcivescovado di Salisburgo. Nel Medioevo fu centro economico della signoria di Bernstein. L’abitato fu distrutto durante il conflitto di Güssing del 1289. Nel XIV secolo arrivarono i privilegi di mercato; nel 1397 Pinkafeld ottenne diritti giudiziari, commerciali e doganali. Il museo cittadino ha sede in un edificio del XVII secolo, un tempo tribunale signorile e municipio. Le collezioni raccontano archeologia, storia religiosa e militare, vigili del fuoco e industria tessile, che resero Pinkafeld un importante centro industriale del Burgenland meridionale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Pinkafeld – geschiedenis, ambacht en textielerfgoed | Europe Explorer",
    "description": "Ontdek Pinkafeld in Zuid-Burgenland: vermeld sinds 860, met historisch stadhuis, stadsmuseum en een rijk textielverleden.",
    "kicker": "Een stad gevormd door eeuwen geschiedenis en ambacht",
    "lead": "Pinkafeld verbindt vroegmiddeleeuwse wortels, de rechten van een historische marktplaats en de lakenmakerstraditie die Zuid-Burgenland vormgaf.",
    "support": "Ontdek het historische centrum en plekken die het stedelijke, culturele en ambachtelijke erfgoed van Pinkafeld tonen op de Europe Explorer-kaart.",
    "cta": "Ontdek Pinkafeld op de kaart",
    "storyTitle": "Van ad Peinicahu tot stad van lakenmakers",
    "factLabel": "Wist je dat?",
    "fact": "Pinkafeld wordt al in het jaar 860 schriftelijk vermeld.",
    "imageAlt": "Het stadhuis van Pinkafeld, een historisch gebouw in het stadscentrum.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Burgenland",
    "tag": "ONTDEKKINGSKAART",
    "story": "Pinkafeld ligt in het bovenste dal van de Pinka, in Zuid-Burgenland. De plaats wordt voor het eerst vermeld in 860, toen Lodewijk de Duitser het landgoed ‘ad Peinicahu’ aan het aartsbisdom Salzburg schonk. In de middeleeuwen was Pinkafeld economisch centrum van de heerlijkheid Bernstein. De nederzetting werd in 1289 tijdens het conflict met Güssing verwoest. In de veertiende eeuw volgden marktrechten; in 1397 kreeg Pinkafeld eigen rechtspraak en markt- en tolrechten. Het stadsmuseum is gevestigd in een zeventiende-eeuws gebouw dat ooit als rechtbank en stadhuis diende. De collecties belichten archeologie, kerk- en garnizoensgeschiedenis, brandweer en textielnijverheid, die Pinkafeld tot een industrieel centrum van Zuid-Burgenland maakte."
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
  const breadcrumb = '<nav aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Pinkafeld</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Pinkafeld', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:47.372028, longitude:16.124413 } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem', position:2, name:t.region, item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem', position:3, name:'Pinkafeld', item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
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
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pinkafeld</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async" width="${PHOTO.width}" height="${PHOTO.height}"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
