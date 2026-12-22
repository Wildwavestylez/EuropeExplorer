import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-hall'
const DESTINATION_ID = 'at-bad-hall'
const CENTER = { lat: '48.033403', lon: '14.208658', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Bad_Hall_Kurpromenade_Trinkhalle-1438.jpg/1280px-Bad_Hall_Kurpromenade_Trinkhalle-1438.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Hall_Kurpromenade_Trinkhalle-1438.jpg",
  "author": "Isiwal",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 720
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Bad Hall – lázeňské město jódových pramenů a zeleného Kurparku | Europe Explorer",
    "description": "Objevte Bad Hall v Horním Rakousku: lázeňskou historii od roku 1829, neoklasicistní Trinkhalle a rozlehlý Kurpark.",
    "kicker": "Lázeňské město, kde příběh vyvěrá z pramenů",
    "lead": "Bad Hall vyrostlo kolem jódových pramenů v údolí Sulzbachu. Historická lázeňská architektura, neoklasicistní Trinkhalle a rozlehlý Kurpark dodnes určují klidný charakter města.",
    "support": "Na mapě Europe Exploreru prozkoumejte lázeňskou čtvrť, historické centrum i další místa Horního Rakouska.",
    "cta": "Prozkoumat Bad Hall na mapě",
    "factLabel": "Věděli jste?",
    "fact": "První soukromá léčebná lázeň zde vznikla roku 1829; o 26 let později se Bad Hall stalo hornorakouskými zemskými lázněmi.",
    "imageAlt": "Neoklasicistní Trinkhalle na lázeňské promenádě v Bad Hall",
    "back": "Zpět na Horní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od solných pramenů k lázeňskému městu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na regionální a státní hranice.",
    "story": "Bad Hall se rozvíjelo kolem pramenů v údolí Sulzbachu, jejichž slaná voda byla známá dávno před vznikem moderních lázní. Jméno Hall se v písemných pramenech objevuje ve 12. století a roku 1287 získala osada tržní práva. Zásadní obrat přineslo poznání jódových vlastností vody: první soukromá léčebná lázeň vznikla roku 1829 a roku 1855 se Bad Hall stalo hornorakouskými zemskými lázněmi. Tuto proměnu připomíná Kurpark s alejemi, historickým lázeňským domem a neoklasicistní Trinkhalle z roku 1873. Park o rozloze přibližně 34 hektarů propojuje lázeňskou čtvrť s centrem a dává městu klidný rytmus. Bad Hall získalo městská práva roku 2001, jeho identita však zůstává spjata s léčivými prameny a tradicí lázeňství.",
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
    "title": "Bad Hall – Kurstadt mit Jodsolequellen und historischem Kurpark | Europe Explorer",
    "description": "Entdecken Sie Bad Hall in Oberösterreich: die Kurtradition seit 1829, die neoklassizistische Trinkhalle und den weitläufigen Kurpark.",
    "kicker": "Eine Kurstadt, deren Geschichte aus Quellen entspringt",
    "lead": "Bad Hall entstand rund um jodhaltige Quellen im Sulzbachtal. Historische Kurbauten, die neoklassizistische Trinkhalle und der große Kurpark prägen bis heute den ruhigen Charakter der Stadt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Kurviertel, das historische Zentrum und weitere Orte Oberösterreichs.",
    "cta": "Bad Hall auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste private Badeanstalt entstand 1829; 1855 wurde Bad Hall zum oberösterreichischen Landesbad.",
    "imageAlt": "Die neoklassizistische Trinkhalle an der Kurpromenade in Bad Hall",
    "back": "Zurück nach Oberösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Von den Salzquellen zur Kurstadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "story": "Bad Hall entwickelte sich rund um die Quellen im Sulzbachtal, deren salzhaltiges Wasser schon vor dem modernen Kurbetrieb bekannt war. Der Name Hall erscheint im 12. Jahrhundert in Urkunden; 1287 erhielt die Handwerkersiedlung das Marktrecht. Eine neue Epoche begann mit der Erkenntnis, dass das Wasser Jod enthält: 1829 entstand die erste private Badeanstalt, 1855 wurde Bad Hall zum oberösterreichischen Landesbad. Der Kurpark erinnert an diesen Wandel. Seine Alleen verbinden Badehäuser mit der neoklassizistischen Trinkhalle von 1873. Die rund 34 Hektar große Anlage führt vom Kurviertel ins Zentrum und prägt den ruhigen Rhythmus des Ortes. 2001 erhielt Bad Hall das Stadtrecht; seine Identität bleibt eng mit den Jodsolequellen und der Kurtradition verbunden.",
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
    "title": "Bad Hall – Upper Austrian spa town of iodine springs and Kurpark | Europe Explorer",
    "description": "Discover Bad Hall in Upper Austria: its spa heritage dating from 1829, neoclassical Trinkhalle and expansive Kurpark.",
    "kicker": "A spa town shaped by its healing springs",
    "lead": "Bad Hall grew around iodine-rich springs in the Sulzbach valley. Historic spa buildings, the neoclassical Trinkhalle and a spacious park still define the town’s calm character.",
    "support": "Explore the spa quarter, historic centre and other Upper Austrian destinations on the Europe Explorer map.",
    "cta": "Explore Bad Hall on the map",
    "factLabel": "Did you know?",
    "fact": "The first private bathing establishment opened here in 1829; Bad Hall became an Upper Austrian provincial spa in 1855.",
    "imageAlt": "The neoclassical Trinkhalle on the spa promenade in Bad Hall",
    "back": "Back to Upper Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From saline springs to a spa town",
    "relatedHeading": "Keep discovering Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "story": "Bad Hall grew around the springs of the Sulzbach valley, where saline water was known before the modern spa developed. The name Hall appears in records in the twelfth century, and the artisan settlement received market rights in 1287. A new chapter began when the iodine-rich qualities of the water were recognised: the first private bathing establishment opened in 1829, and in 1855 Bad Hall became an Upper Austrian provincial spa. The Kurpark recalls this transformation. Its avenues connect historic bathing buildings with the neoclassical Trinkhalle, opened in 1873. Covering around 34 hectares, the park links the spa quarter with the centre and gives the town an unhurried rhythm. Bad Hall received town status in 2001, yet remains tied to its iodine-saline springs and spa tradition.",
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
    "title": "Bad Hall – ciudad balneario de manantiales yodados y jardines | Europe Explorer",
    "description": "Descubre Bad Hall, en Alta Austria: su tradición termal desde 1829, la Trinkhalle neoclásica y el amplio Kurpark.",
    "kicker": "Una ciudad balneario nacida de sus manantiales",
    "lead": "Bad Hall creció alrededor de los manantiales yodados del valle del Sulzbach. Los edificios termales históricos, la Trinkhalle neoclásica y el gran parque definen su carácter sereno.",
    "support": "Explora en el mapa de Europe Explorer el barrio termal, el centro histórico y otros lugares de Alta Austria.",
    "cta": "Explorar Bad Hall en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El primer establecimiento privado de baños abrió en 1829; en 1855 Bad Hall pasó a ser balneario de Alta Austria.",
    "imageAlt": "La Trinkhalle neoclásica en el paseo termal de Bad Hall",
    "back": "Volver a Alta Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "De los manantiales salinos a la ciudad balneario",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "story": "Bad Hall creció alrededor de los manantiales del valle del Sulzbach, cuyas aguas salinas se conocían antes del balneario moderno. El nombre Hall aparece en documentos del siglo XII y el asentamiento artesanal obtuvo derechos de mercado en 1287. Una nueva etapa comenzó al reconocerse las propiedades yodadas del agua: en 1829 abrió el primer establecimiento privado de baños y en 1855 Bad Hall se convirtió en balneario de Alta Austria. El Kurpark conserva la memoria de aquella transformación. Sus avenidas enlazan los edificios termales con la Trinkhalle neoclásica, inaugurada en 1873. Con unas 34 hectáreas, el parque conecta el barrio balneario con el centro. Bad Hall obtuvo el título de ciudad en 2001, pero su identidad sigue unida a los manantiales de sal y yodo y a la tradición termal.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Espacio natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Bad Hall – ville thermale aux sources iodées et au grand Kurpark | Europe Explorer",
    "description": "Découvrez Bad Hall en Haute-Autriche : son histoire thermale depuis 1829, la Trinkhalle néoclassique et son vaste parc.",
    "kicker": "Une ville thermale façonnée par ses sources",
    "lead": "Bad Hall s’est développé autour des sources iodées de la vallée du Sulzbach. Les bâtiments thermaux historiques, la Trinkhalle néoclassique et le grand parc donnent encore à la ville son atmosphère paisible.",
    "support": "Explorez le quartier thermal, le centre historique et les autres destinations de Haute-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Bad Hall sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le premier établissement privé de bains ouvre en 1829 ; Bad Hall devient une station thermale provinciale en 1855.",
    "imageAlt": "La Trinkhalle néoclassique sur la promenade thermale de Bad Hall",
    "back": "Retour en Haute-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Des sources salines à la ville thermale",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "story": "Bad Hall s’est développé autour des sources de la vallée du Sulzbach, dont l’eau saline était connue avant la station thermale moderne. Le nom de Hall apparaît dans les documents au XIIe siècle et ce bourg d’artisans obtient le droit de tenir marché en 1287. Une nouvelle époque commence lorsque les propriétés iodées de l’eau sont reconnues : le premier établissement privé de bains ouvre en 1829 et, en 1855, Bad Hall devient une station thermale provinciale de Haute-Autriche. Le Kurpark témoigne de cette transformation. Avec environ 34 hectares, le parc relie le quartier thermal au centre et donne à la ville son rythme paisible. Bad Hall obtient le statut de ville en 2001, mais son identité reste liée à ses sources iodées et salines et à la tradition thermale.",
    "typeLabels": {
      "city": "Ville",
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
    "title": "Bad Hall – città termale tra sorgenti iodate e Kurpark | Europe Explorer",
    "description": "Scopri Bad Hall in Alta Austria: la tradizione termale dal 1829, la Trinkhalle neoclassica e il grande Kurpark.",
    "kicker": "Una città termale nata dalle sue sorgenti",
    "lead": "Bad Hall si è sviluppata attorno alle sorgenti iodate della valle del Sulzbach. Edifici termali storici, la Trinkhalle neoclassica e un grande parco ne definiscono ancora il carattere tranquillo.",
    "support": "Esplora sulla mappa Europe Explorer il quartiere termale, il centro storico e altri luoghi dell’Alta Austria.",
    "cta": "Esplora Bad Hall sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il primo stabilimento balneare privato aprì nel 1829; nel 1855 Bad Hall divenne stazione termale provinciale dell’Alta Austria.",
    "imageAlt": "La Trinkhalle neoclassica sulla passeggiata termale di Bad Hall",
    "back": "Torna in Alta Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Dalle sorgenti saline alla città termale",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "story": "Bad Hall si sviluppò attorno alle sorgenti della valle del Sulzbach, le cui acque saline erano note prima delle terme moderne. Il nome Hall compare nei documenti nel XII secolo e il borgo artigiano ottenne i diritti di mercato nel 1287. Una nuova fase iniziò quando furono riconosciute le proprietà iodate dell’acqua: nel 1829 aprì il primo stabilimento balneare privato e nel 1855 Bad Hall divenne una stazione termale provinciale dell’Alta Austria. Il Kurpark racconta questa trasformazione. I suoi viali collegano gli edifici termali alla Trinkhalle neoclassica, inaugurata nel 1873. Con circa 34 ettari, il parco unisce il quartiere termale al centro. Bad Hall ottenne lo status di città nel 2001, ma la sua identità resta legata alle sorgenti iodate e saline e alla tradizione termale.",
    "typeLabels": {
      "city": "Città",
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
    "title": "Bad Hall – kuuroord met jodiumbronnen en historisch Kurpark | Europe Explorer",
    "description": "Ontdek Bad Hall in Opper-Oostenrijk: de kuurtraditie sinds 1829, de neoklassieke Trinkhalle en het uitgestrekte Kurpark.",
    "kicker": "Een kuuroord gevormd door zijn bronnen",
    "lead": "Bad Hall ontstond rond de jodiumrijke bronnen in het Sulzbachdal. Historische kuurgebouwen, de neoklassieke Trinkhalle en het grote park bepalen nog altijd het rustige karakter van de plaats.",
    "support": "Verken de kuurwijk, het historische centrum en andere bestemmingen in Opper-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Hall op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het eerste particuliere badhuis opende in 1829; in 1855 werd Bad Hall een kuuroord van Opper-Oostenrijk.",
    "imageAlt": "De neoklassieke Trinkhalle aan de kuurpromenade in Bad Hall",
    "back": "Terug naar Opper-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van zoute bronnen naar kuuroord",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "story": "Bad Hall groeide rond de bronnen in het Sulzbachdal, waarvan het zoute water al bekend was vóór het moderne kuuroord ontstond. De naam Hall duikt op in bronnen uit de twaalfde eeuw; in 1287 kreeg de ambachtelijke nederzetting marktrechten. Een nieuw tijdperk begon toen de jodiumhoudende eigenschappen van het water werden herkend: in 1829 opende het eerste particuliere badhuis en in 1855 werd Bad Hall een kuuroord van Opper-Oostenrijk. Het Kurpark vertelt nog altijd dit verhaal. De lanen verbinden historische badgebouwen met de neoklassieke Trinkhalle uit 1873. Met ongeveer 34 hectare verbindt het park de kuurwijk met het centrum en bepaalt het het rustige ritme van de plaats. Bad Hall kreeg in 2001 stadsrechten, maar blijft nauw verbonden met de jodiumrijke zoutbronnen en de kuurtraditie.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Hall</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Bad Hall', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:'Bad Hall',item:canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Hall</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
