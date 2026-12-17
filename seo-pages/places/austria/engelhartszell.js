import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/engelhartszell'
const DESTINATION_ID = 'at-engelhartszell'
const CENTER = { lat: '48.502600', lon: '13.733700', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Engelhartszell_-_Stift_Engelszell.jpg/1280px-Engelhartszell_-_Stift_Engelszell.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Engelhartszell_-_Stift_Engelszell.jpg",
  "author": "Wolfgang Sauber",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 960
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Engelhartszell – dunajské městečko, Stift Engelszell a Mini-Donau | Europe Explorer",
    "description": "Objevte Engelhartszell na horním Dunaji: bývalé opatství Stift Engelszell, rokokový kostel a vodní svět Mini-Donau.",
    "kicker": "Dunajské městečko s klášterním dědictvím a vodním světem",
    "lead": "Na horním Dunaji nedaleko Pasova spojuje Engelhartszell středověké obchodní dějiny, výraznou klášterní architekturu a hravé poznávání řeky.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, Stift Engelszell i Mini-Donau na jednom místě.",
    "cta": "Prozkoumat Engelhartszell na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Mini-Donau představuje šest úseků Dunaje od pramene k ústí; součástí areálu je také velké akvárium s dunajskými rybami.",
    "imageAlt": "Letecký pohled na Stift Engelszell a areál Mini-Donau v Engelhartszellu",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Klášterní dějiny na břehu velké evropské řeky",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "story": "Engelhartszell se rozkládá na pravém břehu horního Dunaje nedaleko Pasova. První písemná zmínka z roku 1194 souvisí s místní mýtní stanicí; roku 1293 je sídlo doloženo jako tržní městečko a ve stejném roce založil pasovský biskup Wernhard z Prambachu cisterciácké opatství Engelszell. Klášter byl roku 1786 zrušen, v roce 1925 se do něj vrátili trapisté a roku 1931 byl povýšen na opatství. Jeho rokokový kostel Nanebevzetí Panny Marie vznikal v letech 1754–1764 a věž dosahuje 76 metrů. Mnišská komunita skončila v roce 2023; správu areálu následně převzala linecká diecéze. Hned vedle zve Mini-Donau k hravému poznávání šesti úseků řeky od pramene k ústí a k návštěvě akvária s dunajskými rybami pro malé i velké.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historické místo",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Engelhartszell – Donaumarkt, Stift Engelszell und Mini-Donau | Europe Explorer",
    "description": "Entdecken Sie Engelhartszell an der oberen Donau: das ehemalige Stift Engelszell, seine Rokokokirche und die Mini-Donau.",
    "kicker": "Ein Donaumarkt zwischen Klostergeschichte und Wassererlebnis",
    "lead": "An der oberen Donau bei Passau verbindet Engelhartszell mittelalterliche Handelsgeschichte, bedeutende Klosterarchitektur und spielerische Flusserlebnisse.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den historischen Ortskern, das Stift Engelszell und die Mini-Donau.",
    "cta": "Engelhartszell auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Mini-Donau zeigt sechs Flussabschnitte von der Quelle bis zur Mündung; ein Großaquarium ergänzt den Rundgang.",
    "imageAlt": "Luftaufnahme des Stifts Engelszell und des Geländes der Mini-Donau in Engelhartszell",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Klostergeschichte am Ufer eines großen europäischen Stroms",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Engelhartszell liegt am rechten Ufer der oberen Donau, unweit von Passau. 1194 wird der Ort erstmals als Mautstelle erwähnt, 1293 bereits als Markt. Im selben Jahr gründete der Passauer Bischof Wernhard von Prambach das Zisterzienserstift Engelszell. 1786 wurde das Kloster aufgehoben, 1925 kehrten Trappisten zurück; 1931 wurde Engelszell zur Abtei erhoben. Die Rokokostiftskirche Mariä Himmelfahrt entstand zwischen 1754 und 1764, ihr Turm ist 76 Meter hoch. Die Mönchsgemeinschaft endete 2023; später übernahm die Diözese Linz die Verantwortung für die Anlage. Gleich nebenan macht die Mini-Donau sechs Flussabschnitte vom Ursprung bis zur Mündung im Kleinformat erlebbar. Ein großes Aquarium zeigt heimische Donaufische und ergänzt den spielerischen Blick auf den Strom.",
    "typeLabels": {
      "city": "Ort",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturraum",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Engelhartszell – a Danube town, Engelszell Abbey and Mini-Danube | Europe Explorer",
    "description": "Explore Engelhartszell on the upper Danube, from former Engelszell Abbey and its Rococo church to the interactive Mini-Danube.",
    "kicker": "A Danube town shaped by monastic history and water",
    "lead": "On the upper Danube near Passau, Engelhartszell brings together medieval trading history, remarkable abbey architecture and hands-on river discovery.",
    "support": "Explore the historic centre, Engelszell Abbey and the Mini-Danube together on the Europe Explorer map.",
    "cta": "Explore Engelhartszell on the map",
    "factLabel": "Did you know?",
    "fact": "Mini-Danube presents six stages of the river from source to estuary, alongside a large aquarium of Danube fish.",
    "imageAlt": "Aerial view of Engelszell Abbey and the Mini-Danube grounds in Engelhartszell",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Monastic history on the bank of a great European river",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Engelhartszell stands on the right bank of the upper Danube, not far from Passau. First mentioned in 1194 as a toll station, it was recorded as a market by 1293. That same year, Passau’s Bishop Wernhard von Prambach founded Engelszell Abbey for Cistercian monks. The monastery was dissolved in 1786, Trappists returned in 1925, and it became an abbey in 1931. The Rococo collegiate church of the Assumption was built between 1754 and 1764; its tower rises 76 metres. The monastic community ended in 2023; the Diocese of Linz later took responsibility for the complex. Beside the former abbey, Mini-Danube turns six stages of the river, from source to estuary, into a hands-on miniature landscape. A large aquarium introduces visitors to fish native to the Danube.",
    "typeLabels": {
      "city": "Town",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Engelhartszell – un pueblo del Danubio, abadía de Engelszell y Mini-Donau | Europe Explorer",
    "description": "Descubre Engelhartszell, en el alto Danubio: la antigua abadía de Engelszell, su iglesia rococó y el espacio interactivo Mini-Donau.",
    "kicker": "Un pueblo danubiano entre historia monástica y agua",
    "lead": "A orillas del alto Danubio, cerca de Passau, Engelhartszell reúne historia comercial medieval, arquitectura monástica y experiencias para descubrir el río.",
    "support": "Explora en el mapa Europe Explorer el centro histórico, la abadía de Engelszell y Mini-Donau.",
    "cta": "Explorar Engelhartszell en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Mini-Donau recrea seis tramos del río, desde su nacimiento hasta la desembocadura, y cuenta con un gran acuario.",
    "imageAlt": "Vista aérea de la abadía de Engelszell y del recinto Mini-Donau en Engelhartszell",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Historia monástica a orillas de un gran río europeo",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Engelhartszell se extiende en la orilla derecha del alto Danubio, cerca de Passau. Su primera mención documental, en 1194, está relacionada con un puesto de peaje; en 1293 ya aparece como mercado. Ese mismo año, el obispo de Passau Wernhard von Prambach fundó la abadía cisterciense de Engelszell. El monasterio fue suprimido en 1786, los trapenses regresaron en 1925 y en 1931 se convirtió en abadía. La iglesia rococó de la Asunción se construyó entre 1754 y 1764 y su torre alcanza los 76 metros. La comunidad monástica terminó en 2023 y después la diócesis de Linz asumió la gestión del conjunto. Junto a la antigua abadía, Mini-Donau presenta seis tramos del río, desde su nacimiento hasta la desembocadura, en un recorrido interactivo en miniatura. Un acuario muestra peces del Danubio.",
    "typeLabels": {
      "city": "Localidad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Engelhartszell – bourg du Danube, abbaye d’Engelszell et Mini-Donau | Europe Explorer",
    "description": "Découvrez Engelhartszell sur le haut Danube : l’ancienne abbaye d’Engelszell, son église rococo et le parcours Mini-Donau.",
    "kicker": "Un bourg danubien entre héritage monastique et découverte de l’eau",
    "lead": "Sur le haut Danube, près de Passau, Engelhartszell associe histoire commerciale médiévale, architecture abbatiale et découverte ludique du fleuve.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’abbaye d’Engelszell et Mini-Donau.",
    "cta": "Explorer Engelhartszell sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mini-Donau présente six étapes du fleuve, de sa source à son embouchure, avec un grand aquarium consacré aux poissons du Danube.",
    "imageAlt": "Vue aérienne de l’abbaye d’Engelszell et du site Mini-Donau à Engelhartszell",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DES DÉCOUVERTES",
    "storyTitle": "Une histoire monastique au bord d’un grand fleuve européen",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Engelhartszell s’étire sur la rive droite du haut Danube, près de Passau. Sa première mention écrite, en 1194, est liée à un poste de péage ; en 1293, le lieu est déjà attesté comme bourg marchand. Cette même année, l’évêque de Passau Wernhard von Prambach fonda l’abbaye cistercienne d’Engelszell. Le monastère fut supprimé en 1786, les trappistes y revinrent en 1925 et l’établissement devint abbaye en 1931. L’église abbatiale rococo de l’Assomption fut construite de 1754 à 1764 ; sa tour atteint 76 mètres. La communauté monastique a pris fin en 2023 et le diocèse de Linz a ensuite repris la responsabilité du domaine. Tout près, Mini-Donau fait découvrir six étapes du fleuve, de sa source à son embouchure, dans un paysage miniature interactif. Un aquarium montre les poissons du Danube.",
    "typeLabels": {
      "city": "Bourg",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Lieu historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Engelhartszell – borgo sul Danubio, abbazia di Engelszell e Mini-Donau | Europe Explorer",
    "description": "Scopri Engelhartszell sull’alto Danubio: l’antica abbazia di Engelszell, la chiesa rococò e il percorso interattivo Mini-Donau.",
    "kicker": "Un borgo danubiano tra storia monastica e acqua",
    "lead": "Sull’alto Danubio, vicino a Passau, Engelhartszell unisce storia commerciale medievale, architettura abbaziale e scoperta del fiume.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, l’abbazia di Engelszell e Mini-Donau.",
    "cta": "Esplora Engelhartszell sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Mini-Donau presenta sei tappe del fiume dalla sorgente alla foce e comprende un grande acquario con pesci del Danubio.",
    "imageAlt": "Veduta aerea dell’abbazia di Engelszell e dell’area Mini-Donau a Engelhartszell",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Storia monastica sulle rive di un grande fiume europeo",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Engelhartszell sorge sulla riva destra dell’alto Danubio, vicino a Passau. La prima menzione documentaria del 1194 è legata a una stazione di pedaggio; nel 1293 il luogo risulta già attestato come mercato. Nello stesso anno il vescovo di Passau Wernhard von Prambach fondò l’abbazia cistercense di Engelszell. Il monastero fu soppresso nel 1786, i trappisti tornarono nel 1925 e nel 1931 fu elevato ad abbazia. La chiesa rococò dell’Assunzione fu costruita tra il 1754 e il 1764; la torre raggiunge i 76 metri. La comunità monastica è terminata nel 2023 e in seguito la diocesi di Linz ha assunto la responsabilità del complesso. Mini-Donau presenta sei tappe del fiume, dalla sorgente alla foce, in un percorso interattivo in miniatura. Un acquario mostra pesci del Danubio.",
    "typeLabels": {
      "city": "Borgo",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Engelhartszell – Donaustadje, Stift Engelszell en Mini-Donau | Europe Explorer",
    "description": "Ontdek Engelhartszell aan de bovenloop van de Donau: de voormalige abdij Engelszell, de rococokerk en het interactieve Mini-Donau.",
    "kicker": "Een Donaustadje met kloostergeschiedenis en waterbeleving",
    "lead": "Aan de bovenloop van de Donau, bij Passau, komen in Engelhartszell middeleeuwse handelsgeschiedenis, kloosterarchitectuur en speelse rivierontdekking samen.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, Stift Engelszell en Mini-Donau.",
    "cta": "Ontdek Engelhartszell op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Mini-Donau laat zes riviertrajecten van bron tot monding zien en heeft ook een groot aquarium met Donauvissen.",
    "imageAlt": "Luchtfoto van Stift Engelszell en het terrein van Mini-Donau in Engelhartszell",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Kloostergeschiedenis aan de oever van een grote Europese rivier",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "story": "Engelhartszell ligt op de rechteroever van de bovenloop van de Donau, vlak bij Passau. De eerste schriftelijke vermelding uit 1194 houdt verband met een tolstation; in 1293 wordt de plaats al als markt vermeld. In datzelfde jaar stichtte de bisschop van Passau, Wernhard von Prambach, de cisterciënzerabdij Engelszell. Het klooster werd in 1786 opgeheven, in 1925 keerden trappisten terug en in 1931 werd het een abdij. De rococokerk Maria-Tenhemelopneming werd tussen 1754 en 1764 gebouwd; de toren is 76 meter hoog. De monnikengemeenschap eindigde in 2023; later nam het bisdom Linz de verantwoordelijkheid voor het complex over. Naast de voormalige abdij laat Mini-Donau zes riviertrajecten, van bron tot monding, als interactieve miniatuur beleven. Een groot aquarium toont inheemse Donauvissen.",
    "typeLabels": {
      "city": "Plaats",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'AT', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
      : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(t.typeLabels[item.type] || t.typeLabels.other) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Engelhartszell</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Engelhartszell', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Engelhartszell',item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related,lang,t)
  const html = `<!doctype html>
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Engelhartszell</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
