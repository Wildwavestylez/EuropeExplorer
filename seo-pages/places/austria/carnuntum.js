import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/carnuntum'
const DESTINATION_ID = 'at-carnuntum'
const CENTER = { lat: '48.113188', lon: '16.861547', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Petronell_-_Freilichtmuseum.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Petronell_-_Freilichtmuseum.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "name": "Římské město Carnuntum",
    "country": "Rakousko",
    "locale": "cs_AT",
    "title": "Římské město Carnuntum – antické centrum na Dunajském limitu | Europe Explorer",
    "description": "Poznejte Carnuntum, významné římské město na Dunaji. Archeologický park, obnovená římská čtvrť, amfiteátry a pozdně antická brána Heidentor.",
    "kicker": "Na hranici říše, kde Dunaj chránil římský svět",
    "lead": "Na dunajském pomezí někdejší římské říše vyrostlo z vojenského tábora jedno z nejvýznamnějších měst provincie Panonie. Dnes tu archeologie odkrývá svět legionářů, obchodníků i každodenního života.",
    "support": "Na mapě Europe Exploreru prozkoumáte římskou městskou čtvrť, Heidentor i další místa rozsáhlého archeologického areálu.",
    "cta": "Prozkoumat Carnuntum na mapě",
    "storyTitle": "Město, které střežilo římskou hranici",
    "story": "Carnuntum vzniklo na dunajské hranici římské říše jako vojenské stanoviště na počátku 1. století. Zimní tábor spojený s císařem Tiberiem se proměnil v důležité město, kde se setkávali legionáři, obchodníci a řemeslníci z různých částí impéria. Poloha na křižovatce Dunajského limitu a Jantarové stezky podporovala obchod. Ve 2. století zde pobýval Marcus Aurelius; roku 308 se Carnuntum stalo dějištěm významné konference císařů. Archeologická krajina leží mezi Petronell-Carnuntum a Bad Deutsch-Altenburg. V římské městské čtvrti byly na původním místě obnoveny domy, vila i lázně podle archeologických poznatků. Heidentor, monumentální čtyřstranný oblouk z pozdní antiky, připomíná někdejší význam sídla. Carnuntum propojuje výzkum, ochranu památek a poznávání antického života.",
    "factLabel": "Věděli jste?",
    "fact": "Roku 308 se Carnuntum stalo dějištěm konference císařů, která měla pomoci obnovit stabilitu římské říše.",
    "imageAlt": "Obnovená římská městská čtvrť v archeologickém parku Carnuntum s římskými stavbami",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "distance": "přibližně",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    },
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "name": "Römerstadt Carnuntum",
    "country": "Österreich",
    "locale": "de_AT",
    "title": "Römerstadt Carnuntum – antikes Zentrum am Donaulimes | Europe Explorer",
    "description": "Entdecken Sie Carnuntum am Donaulimes: das rekonstruierte römische Stadtviertel, Amphitheater und das spätantike Heidentor.",
    "kicker": "Am Rand des Reiches, wo die Donau Rom schützte",
    "lead": "An der Donaugrenze des Römischen Reiches entwickelte sich aus einem Militärlager eine bedeutende Stadt der Provinz Pannonien. Heute macht die Archäologie die Welt der Legionäre, Händler und des Alltagslebens wieder sichtbar.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie das römische Stadtviertel, das Heidentor und weitere Orte der weitläufigen archäologischen Landschaft.",
    "cta": "Carnuntum auf der Karte entdecken",
    "storyTitle": "Eine Stadt am römischen Donaulimes",
    "story": "Carnuntum entstand an der Donaugrenze des Römischen Reiches als militärischer Stützpunkt zu Beginn des 1. Jahrhunderts. Aus dem mit Kaiser Tiberius verbundenen Winterlager entwickelte sich ein Handels- und Militärzentrum. Die Lage am Schnittpunkt von Donaulimes und Bernsteinstraße stärkte den Handel. Im 2. Jahrhundert hielt sich Mark Aurel hier auf; 308 wurde Carnuntum Schauplatz einer Kaiserkonferenz. Die archäologische Landschaft liegt zwischen Petronell-Carnuntum und Bad Deutsch-Altenburg. Im römischen Stadtviertel wurden Häuser, Villa und Thermen am Originalstandort nach archäologischen Befunden rekonstruiert. Das Heidentor, ein spätantiker Vierbogenbau, erinnert an die einstige Bedeutung des Ortes. Heute verbindet Carnuntum Forschung, Denkmalschutz und Einblicke in das antike Leben.",
    "factLabel": "Schon gewusst?",
    "fact": "Im Jahr 308 fand in Carnuntum eine Kaiserkonferenz statt, die zur Stabilisierung des Römischen Reiches beitragen sollte.",
    "imageAlt": "Rekonstruiertes römisches Stadtviertel im Archäologischen Park Carnuntum",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regional- und Staatsgrenzen.",
    "distance": "ca.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "tag": "ENTDECKERKARTE"
  },
  "en": {
    "name": "Roman City of Carnuntum",
    "country": "Austria",
    "locale": "en_AT",
    "title": "Roman City of Carnuntum – an ancient Danube frontier centre | Europe Explorer",
    "description": "Explore Carnuntum on the Roman Danube frontier: its reconstructed city quarter, amphitheatres and the late Roman Heidentor.",
    "kicker": "At the frontier where the Danube guarded Rome",
    "lead": "On the Danube edge of the Roman Empire, a military camp grew into one of the great cities of the province of Pannonia. Archaeology now reveals the world of soldiers, merchants and everyday life.",
    "support": "Explore the Roman City Quarter, the Heidentor and other sites across the archaeological landscape on the Europe Explorer map.",
    "cta": "Explore Carnuntum on the map",
    "storyTitle": "A city on Rome’s Danube frontier",
    "story": "Carnuntum began as a Roman military outpost on the Danube frontier in the early first century. The winter camp associated with Emperor Tiberius grew into an important city where soldiers, merchants and craftspeople met. Its position at the junction of the Danube frontier and the Amber Road encouraged trade. Emperor Marcus Aurelius stayed here in the second century; in 308 Carnuntum hosted an imperial conference. The archaeological landscape lies between Petronell-Carnuntum and Bad Deutsch-Altenburg. In the Roman City Quarter, houses, a villa and baths have been reconstructed on their sites using archaeological evidence. The late Roman Heidentor, a monumental four-sided arch, recalls the city’s importance. Carnuntum connects research, conservation and interpretation of ancient life.",
    "factLabel": "Did you know?",
    "fact": "In 308, Carnuntum hosted an imperial conference convened to help restore stability to the Roman Empire.",
    "imageAlt": "Reconstructed Roman city quarter in the Carnuntum Archaeological Park",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "distance": "approx.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    },
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "name": "Ciudad romana de Carnuntum",
    "country": "Austria",
    "locale": "es_AT",
    "title": "Carnuntum – ciudad romana en el limes del Danubio | Europe Explorer",
    "description": "Descubre Carnuntum, ciudad romana del Danubio: su barrio reconstruido, los anfiteatros y el arco tardorromano Heidentor.",
    "kicker": "En la frontera donde el Danubio protegía Roma",
    "lead": "En la frontera danubiana del Imperio romano, un campamento militar se convirtió en una de las grandes ciudades de la provincia de Panonia. La arqueología permite descubrir hoy el mundo de los soldados, comerciantes y la vida cotidiana.",
    "support": "Explora en el mapa de Europe Explorer el barrio romano, el Heidentor y otros lugares del amplio paisaje arqueológico.",
    "cta": "Explorar Carnuntum en el mapa",
    "storyTitle": "Una ciudad en la frontera romana del Danubio",
    "story": "Carnuntum nació como puesto militar romano en la frontera del Danubio a comienzos del siglo I. El campamento vinculado al emperador Tiberio se transformó en ciudad, donde coincidían legionarios, comerciantes y artesanos. Su posición entre el limes danubiano y la Ruta del Ámbar favoreció el comercio. En el siglo II residió aquí Marco Aurelio; en 308, Carnuntum acogió una conferencia imperial. El paisaje arqueológico se extiende entre Petronell-Carnuntum y Bad Deutsch-Altenburg. En el barrio romano se reconstruyeron viviendas, una villa y unas termas siguiendo los hallazgos arqueológicos. El Heidentor, antiguo arco de cuatro frentes, recuerda la etapa tardorromana. Hoy Carnuntum reúne investigación, conservación patrimonial y el descubrimiento de la vida antigua.",
    "factLabel": "¿Sabías que…?",
    "fact": "En 308, Carnuntum acogió una conferencia imperial convocada para contribuir a restablecer la estabilidad del Imperio romano.",
    "imageAlt": "Barrio romano reconstruido en el Parque Arqueológico de Carnuntum",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "distance": "aprox.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "name": "Ville romaine de Carnuntum",
    "country": "Autriche",
    "locale": "fr_AT",
    "title": "Carnuntum – cité romaine sur le limes du Danube | Europe Explorer",
    "description": "Découvrez Carnuntum sur le limes du Danube : son quartier romain reconstitué, ses amphithéâtres et le monument tardif Heidentor.",
    "kicker": "Aux confins de l’Empire, là où le Danube protégeait Rome",
    "lead": "Sur la frontière danubienne de l’Empire romain, un camp militaire devint l’une des grandes villes de la province de Pannonie. L’archéologie révèle aujourd’hui le monde des soldats, des marchands et de la vie quotidienne.",
    "support": "La carte Europe Explorer vous permet d’explorer le quartier romain, le Heidentor et les autres sites de ce vaste paysage archéologique.",
    "cta": "Explorer Carnuntum sur la carte",
    "storyTitle": "Une ville sur la frontière romaine du Danube",
    "story": "Carnuntum apparut comme poste militaire romain sur la frontière du Danube au début du Ier siècle. Le camp d’hiver associé à l’empereur Tibère devint une ville où se côtoyaient légionnaires, marchands et artisans. Sa position au croisement du limes danubien et de la route de l’ambre renforçait son rôle commercial. Au IIe siècle, Marc Aurèle y séjourna ; en 308, Carnuntum accueillit une conférence impériale. Le paysage archéologique s’étend entre Petronell-Carnuntum et Bad Deutsch-Altenburg. Dans le quartier romain, maisons, villa et thermes ont été reconstruits à partir des données archéologiques. Le Heidentor, ancien arc à quatre faces, rappelle l’époque romaine tardive. Carnuntum associe recherche, conservation du patrimoine et découverte de l’Antiquité.",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 308, Carnuntum accueillit une conférence impériale destinée à contribuer au rétablissement de la stabilité de l’Empire romain.",
    "imageAlt": "Quartier romain reconstitué dans le parc archéologique de Carnuntum",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "distance": "env.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    },
    "tag": "CARTE DE DÉCOUVERTE"
  },
  "it": {
    "name": "Città romana di Carnuntum",
    "country": "Austria",
    "locale": "it_AT",
    "title": "Carnuntum – città romana sul limes danubiano | Europe Explorer",
    "description": "Scopri Carnuntum sul confine romano del Danubio: il quartiere ricostruito, gli anfiteatri e il monumento tardoantico Heidentor.",
    "kicker": "Sul confine dove il Danubio proteggeva Roma",
    "lead": "Sul confine danubiano dell’Impero romano, un campo militare divenne una delle grandi città della provincia di Pannonia. Oggi l’archeologia restituisce il mondo dei soldati, dei mercanti e della vita quotidiana.",
    "support": "Sulla mappa Europe Explorer puoi esplorare il quartiere romano, l’Heidentor e gli altri siti del vasto paesaggio archeologico.",
    "cta": "Esplora Carnuntum sulla mappa",
    "storyTitle": "Una città sul confine romano del Danubio",
    "story": "Carnuntum nacque come presidio militare romano sul confine danubiano all’inizio del I secolo. Il campo invernale legato a Tiberio si trasformò in una città importante, dove si incontravano legionari, mercanti e artigiani dell’Impero. La posizione tra il limes danubiano e la Via dell’Ambra ne rafforzò il valore commerciale. Nel II secolo vi soggiornò Marco Aurelio; nel 308 Carnuntum ospitò una conferenza imperiale di rilievo. Il paesaggio archeologico si estende tra Petronell-Carnuntum e Bad Deutsch-Altenburg. Nel quartiere romano sono state ricostruite sul luogo originario abitazioni, una villa e le terme, sulla base dei reperti archeologici. Il monumentale Heidentor, antico arco a quattro fronti, ricorda la tarda età romana. Carnuntum unisce ricerca, tutela e scoperta della vita antica.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 308 Carnuntum ospitò una conferenza imperiale convocata per contribuire a ristabilire la stabilità dell’Impero romano.",
    "imageAlt": "Quartiere romano ricostruito nel parco archeologico di Carnuntum",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "distance": "circa",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Sito storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    },
    "tag": "MAPPA DELLE SCOPERTE"
  },
  "nl": {
    "name": "Romeinse stad Carnuntum",
    "country": "Oostenrijk",
    "locale": "nl_AT",
    "title": "Carnuntum – Romeinse stad aan de Donaugrens | Europe Explorer",
    "description": "Ontdek Carnuntum aan de Romeinse Donaugrens: de herbouwde stadswijk, amfitheaters en de laat-Romeinse Heidentor.",
    "kicker": "Aan de grens waar de Donau Rome beschermde",
    "lead": "Aan de Donaugrens van het Romeinse Rijk groeide een militair kamp uit tot een van de belangrijke steden van de provincie Pannonia. Archeologisch onderzoek brengt nu de wereld van soldaten, handelaren en het dagelijks leven tot leven.",
    "support": "Ontdek op de Europe Explorer-kaart de Romeinse stadswijk, de Heidentor en andere plekken in het uitgestrekte archeologische landschap.",
    "cta": "Ontdek Carnuntum op de kaart",
    "storyTitle": "Een stad aan de Romeinse Donaugrens",
    "story": "Carnuntum ontstond aan het begin van de eerste eeuw als Romeinse militaire post aan de Donaugrens. Het winterkamp dat met keizer Tiberius wordt verbonden, groeide uit tot een stad waar legionairs, handelaren en ambachtslieden samenkwamen. De ligging bij de kruising van de Donaugrens en de Barnsteenroute stimuleerde handel. In de tweede eeuw verbleef Marcus Aurelius hier; in 308 vond in Carnuntum een keizersconferentie plaats. Het archeologische landschap ligt tussen Petronell-Carnuntum en Bad Deutsch-Altenburg. In de Romeinse stadswijk zijn huizen, een villa en baden herbouwd op basis van archeologisch onderzoek. De laat-Romeinse Heidentor, een boog met vier doorgangen, herinnert aan het belang van de stad. Carnuntum verbindt onderzoek, monumentenzorg en kennismaking met het antieke leven.",
    "factLabel": "Wist je dat?",
    "fact": "In 308 vond in Carnuntum een keizersconferentie plaats om de stabiliteit van het Romeinse Rijk te helpen herstellen.",
    "imageAlt": "Herbouwde Romeinse stadswijk in het Archeologisch Park Carnuntum",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "distance": "ca.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    },
    "tag": "ONTDEKKINGSKAART"
  }
}

function mapUrl(lang) {
 const params = new URLSearchParams({ view:'map', country:'AT', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
 return '/?' + params.toString()
}
function renderRelatedCards(items, lang, t) {
 return items.map(item => {
  const photo = destinationPhotoIndex.photos?.[item.id]
  const image = photo ? '<img src="'+escapeHtml(photo.src)+'" alt="" loading="lazy" decoding="async" width="160" height="112">' : ''
  const credit = photo ? '<span class="related-credit">Photo: '+escapeHtml(photo.author)+' · <a href="'+escapeHtml(photo.filePage)+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+escapeHtml(photo.licenseUrl)+'" target="_blank" rel="license noopener noreferrer">'+escapeHtml(photo.license)+'</a></span>' : ''
  return '<article class="related-item"><a class="related-card" href="/'+lang+escapeHtml(item.route)+'"><span class="related-copy"><strong>'+escapeHtml(item.name)+'</strong><span class="related-type">'+escapeHtml(t.typeLabels[item.type]||t.typeLabels.other)+'</span><span class="related-distance">'+escapeHtml(t.distance)+' '+escapeHtml(item.distance_km)+' km</span></span>'+(photo?'<span class="related-media">'+image+'</span>':'')+'</a>'+credit+'</article>'
 }).join('')
}
export async function onRequestGet({ params }) {
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang)) return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction','name':t.name,'description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'address':{'@type':'PostalAddress','addressLocality':'Petronell-Carnuntum','postalCode':'2404','addressCountry':'AT'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}
 ]
 const relations=await getDestinationRelations(DESTINATION_ID)
 const related=relations?.[lang]||[]
 const relatedCards=renderRelatedCards(related,lang,t)
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4724" height="2964" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
