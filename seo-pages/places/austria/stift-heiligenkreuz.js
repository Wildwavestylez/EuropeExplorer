import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

// Standalone abbey landmark: intentionally independent of the municipality node.
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/stift-heiligenkreuz'
const DESTINATION_ID = 'at-stift-heiligenkreuz'
const CENTER = { lat: '48.055100', lon: '16.131220', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Heiligenkreuz_-_Stift%2C_Luftaufnahme.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Heiligenkreuz_-_Stift,_Luftaufnahme.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "name": "Klášter Heiligenkreuz",
    "country": "Rakousko",
    "locale": "cs_AT",
    "title": "Klášter Heiligenkreuz – cisterciácké dědictví Vídeňského lesa | Europe Explorer",
    "description": "Objevte klášter Heiligenkreuz, založený roku 1133. Románský kostel, gotický ambit, středověké vitráže a živá cisterciácká tradice.",
    "kicker": "Téměř devět století modlitby v srdci Vídeňského lesa",
    "lead": "Uprostřed lesů západně od Vídně stojí cisterciácký klášter, jehož románské a gotické jádro dodnes obývá živá mnišská komunita.",
    "support": "Na mapě Europe Exploreru najdete klášterní areál i historické památky v krajině Wienerwaldu.",
    "cta": "Prozkoumat klášter na mapě",
    "storyTitle": "Středověké srdce, které zůstalo živé",
    "factLabel": "Věděli jste?",
    "fact": "Heiligenkreuz založil roku 1133 markrabě Leopold III.; klášter patří k nejstarším nepřetržitě fungujícím cisterciáckým opatstvím.",
    "imageAlt": "Letecký pohled na cisterciácký klášter Heiligenkreuz ve Vídeňském lese",
    "tag": "MAPA OBJEVŮ",
    "story": "V lesnatém údolí Sattelbachu ve Vídeňském lese založil roku 1133 babenberský markrabě Leopold III. cisterciácký klášter na přání syna Oty, který vstoupil do řádu v burgundském Morimondu. Jméno Sancta Crux, tedy Heiligenkreuz, nesl klášter od počátku; velkou relikvii Kříže daroval Leopold V. roku 1188. Románský kostel byl vysvěcen už roku 1187; ve 13. století přibyl raně gotický ambit a roku 1295 halový chór se studničním domem. Středověký areál dodnes uchovává románské a gotické prvky i vitráže. V kapitulní síni je pohřben Fridrich II. Bojovný, poslední babenberský vévoda, který zemřel roku 1246. Klášter přežil války a osmanské vpády, v 17. a 18. století získal barokní podobu. Heiligenkreuz však není muzeum: cisterciáci zde nepřetržitě žijí, modlí se a vítají návštěvníky.",
    "distance": "přibližně",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "name": "Stift Heiligenkreuz",
    "country": "Österreich",
    "locale": "de_AT",
    "title": "Stift Heiligenkreuz – Zisterzienserkloster im Wienerwald | Europe Explorer",
    "description": "Entdecken Sie Stift Heiligenkreuz: 1133 gegründet, mit romanischer Kirche, gotischem Kreuzgang und lebendiger Zisterziensertradition.",
    "kicker": "Fast neun Jahrhunderte Klosterleben im Wienerwald",
    "lead": "Mitten im Wienerwald westlich von Wien liegt eine Zisterzienserabtei, deren romanische und gotische Mauern bis heute von einer lebendigen Mönchsgemeinschaft bewohnt werden.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Stift und historische Orte im Wienerwald.",
    "cta": "Stift auf der Karte entdecken",
    "storyTitle": "Ein mittelalterliches Kloster, das lebendig blieb",
    "factLabel": "Schon gewusst?",
    "fact": "Stift Heiligenkreuz wurde 1133 von Markgraf Leopold III. gegründet und zählt zu den ältesten bis heute bestehenden Zisterzienserabteien.",
    "imageAlt": "Luftaufnahme des Zisterzienserstifts Heiligenkreuz im Wienerwald",
    "tag": "ENTDECKERKARTE",
    "story": "Im Sattelbachtal des Wienerwaldes gründete Markgraf Leopold III. 1133 ein Zisterzienserkloster – auf Bitten seines Sohnes Otto, der dem Orden in Morimond beigetreten war. Den Namen Heiligenkreuz trug das Stift von Anfang an; die große Kreuzreliquie schenkte Leopold V. 1188. Die romanische Stiftskirche wurde 1187 geweiht; im 13. Jahrhundert entstand der frühgotische Kreuzgang, 1295 folgten Hallenchor und Brunnenhaus. Der Bau bewahrt romanische und gotische Elemente sowie Glasmalereien. Im Kapitelsaal liegt Friedrich II. der Streitbare begraben, der letzte Babenberger Herzog (†1246). Das Kloster überstand Kriege und osmanische Angriffe und erhielt im 17. und 18. Jahrhundert seine barocke Prägung. Heiligenkreuz ist kein Museum: Zisterzienser leben und beten hier weiter und empfangen Gäste.",
    "distance": "ca.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "name": "Heiligenkreuz Abbey",
    "country": "Austria",
    "locale": "en_AT",
    "title": "Heiligenkreuz Abbey – Cistercian heritage in the Vienna Woods | Europe Explorer",
    "description": "Explore Heiligenkreuz Abbey, founded in 1133, with its Romanesque church, Gothic cloister and living Cistercian community.",
    "kicker": "Nearly nine centuries of monastic life in the Vienna Woods",
    "lead": "Among the forests west of Vienna stands a Cistercian abbey whose Romanesque and Gothic heart is still home to a living community of monks.",
    "support": "Explore the abbey grounds and historic places across the Vienna Woods on the Europe Explorer map.",
    "cta": "Explore the abbey on the map",
    "storyTitle": "A medieval abbey that remains alive",
    "factLabel": "Did you know?",
    "fact": "Founded in 1133 by Margrave Leopold III, Heiligenkreuz is among the oldest Cistercian abbeys still inhabited by its monastic community.",
    "imageAlt": "Aerial view of Heiligenkreuz Cistercian Abbey in the Vienna Woods",
    "tag": "DISCOVERY MAP",
    "story": "In the Sattelbach valley of the Vienna Woods, Margrave Leopold III founded a Cistercian abbey in 1133 at the request of his son Otto, who had joined the order at Morimond. The abbey bore the name Heiligenkreuz from the beginning; Leopold V presented the great relic of the True Cross in 1188. The Romanesque church was consecrated in 1187; the 13th century brought an Early Gothic cloister, followed in 1295 by the hall choir and fountain house. The complex preserves medieval architecture. Friedrich II the Quarrelsome, the last Babenberg duke (d. 1246), is buried in the chapter house. The abbey endured wars and Ottoman attacks before gaining a Baroque character in the 17th and 18th centuries. Yet Heiligenkreuz is no museum: Cistercian monks still live and pray here and welcome visitors.",
    "distance": "approx.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "name": "Abadía de Heiligenkreuz",
    "country": "Austria",
    "locale": "es_AT",
    "title": "Abadía de Heiligenkreuz – legado cisterciense en el Bosque de Viena | Europe Explorer",
    "description": "Descubre la abadía de Heiligenkreuz, fundada en 1133, con su iglesia románica, claustro gótico y comunidad cisterciense activa.",
    "kicker": "Casi nueve siglos de vida monástica en el Bosque de Viena",
    "lead": "Entre los bosques al oeste de Viena se alza una abadía cisterciense cuyo núcleo románico y gótico sigue habitado por una comunidad de monjes.",
    "support": "Explora en el mapa de Europe Explorer la abadía y los lugares históricos del Bosque de Viena.",
    "cta": "Explorar la abadía en el mapa",
    "storyTitle": "Una abadía medieval que sigue viva",
    "factLabel": "¿Sabías que…?",
    "fact": "Fundada en 1133 por el margrave Leopoldo III, Heiligenkreuz es una de las abadías cistercienses más antiguas que siguen habitadas.",
    "imageAlt": "Vista aérea de la abadía cisterciense de Heiligenkreuz en el Bosque de Viena",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "En Sattelbach, el margrave Leopoldo III fundó en 1133 una abadía cisterciense a petición de su hijo Otón, que había ingresado en la orden en Morimond. El nombre Heiligenkreuz se usó desde el principio; Leopoldo V donó la gran reliquia de la Santa Cruz en 1188. La iglesia románica fue consagrada en 1187; en el siglo XIII se construyó el claustro gótico temprano y, en 1295, el coro de salón y la casa de la fuente. El conjunto conserva arquitectura medieval y vidrieras. En la sala capitular está enterrado Federico II el Belicoso, último duque de los Babenberg (†1246). La abadía sobrevivió a guerras e incursiones otomanas y adquirió su carácter barroco en los siglos XVII y XVIII. Heiligenkreuz no es un museo: los monjes cistercienses siguen viviendo y rezando aquí y reciben visitantes.",
    "distance": "aprox.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "name": "Abbaye de Heiligenkreuz",
    "country": "Autriche",
    "locale": "fr_AT",
    "title": "Abbaye de Heiligenkreuz – héritage cistercien dans le Wienerwald | Europe Explorer",
    "description": "Découvrez l’abbaye de Heiligenkreuz, fondée en 1133, son église romane, son cloître gothique et sa communauté cistercienne vivante.",
    "kicker": "Près de neuf siècles de vie monastique dans le Wienerwald",
    "lead": "Dans les forêts à l’ouest de Vienne se dresse une abbaye cistercienne dont le cœur roman et gothique accueille toujours une communauté de moines.",
    "support": "Explorez l’abbaye et les sites historiques du Wienerwald sur la carte Europe Explorer.",
    "cta": "Explorer l’abbaye sur la carte",
    "storyTitle": "Une abbaye médiévale toujours vivante",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1133 par le margrave Léopold III, Heiligenkreuz compte parmi les plus anciennes abbayes cisterciennes encore habitées.",
    "imageAlt": "Vue aérienne de l’abbaye cistercienne de Heiligenkreuz dans le Wienerwald",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Dans la vallée du Sattelbach, le margrave Léopold III fonda en 1133 une abbaye cistercienne à la demande de son fils Otton, entré dans l’ordre à Morimond. L’abbaye porta ce nom dès l’origine ; Léopold V lui offrit la grande relique de la Vraie Croix en 1188. L’église romane fut consacrée en 1187 ; le XIIIe siècle vit naître le cloître gothique primitif, puis, en 1295, le chœur-halle et la fontaine. L’ensemble conserve des éléments romans et gothiques ainsi que des vitraux. La salle capitulaire abrite la tombe de Frédéric II le Querelleur, dernier duc des Babenberg (†1246). Elle survécut aux guerres et attaques ottomanes ; les XVIIe et XVIIIe siècles lui donnèrent son décor baroque. Heiligenkreuz n’est pas un musée : les moines y vivent, prient et accueillent les visiteurs.",
    "distance": "env.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "name": "Abbazia di Heiligenkreuz",
    "country": "Austria",
    "locale": "it_AT",
    "title": "Abbazia di Heiligenkreuz – eredità cistercense nel Wienerwald | Europe Explorer",
    "description": "Scopri l’abbazia di Heiligenkreuz, fondata nel 1133, con la chiesa romanica, il chiostro gotico e la comunità cistercense ancora attiva.",
    "kicker": "Quasi nove secoli di vita monastica nel Wienerwald",
    "lead": "Tra i boschi a ovest di Vienna sorge un’abbazia cistercense il cui cuore romanico e gotico è ancora abitato da una comunità di monaci.",
    "support": "Esplora sulla mappa Europe Explorer l’abbazia e i luoghi storici del Wienerwald.",
    "cta": "Esplora l’abbazia sulla mappa",
    "storyTitle": "Un’abbazia medievale ancora viva",
    "factLabel": "Lo sapevi?",
    "fact": "Fondata nel 1133 dal margravio Leopoldo III, Heiligenkreuz è tra le più antiche abbazie cistercensi ancora abitate.",
    "imageAlt": "Veduta aerea dell’abbazia cistercense di Heiligenkreuz nel Wienerwald",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Nella valle del Sattelbach, nel Wienerwald, il margravio Leopoldo III dei Babenberg fondò nel 1133 un’abbazia cistercense su richiesta del figlio Ottone, entrato nell’ordine a Morimond, in Borgogna. Il monastero portò questo nome fin dall’inizio; Leopoldo V donò la grande reliquia della Vera Croce nel 1188. La chiesa romanica fu consacrata nel 1187; nel XIII secolo seguì il chiostro protogotico e, nel 1295, furono completati il coro a sala e il pozzo coperto. Conserva elementi romanici, gotici e vetrate. Nella sala capitolare è sepolto Federico II il Bellicoso, ultimo duca dei Babenberg (†1246). Il monastero superò guerre e incursioni ottomane e assunse il carattere barocco nei secoli XVII e XVIII. Heiligenkreuz non è un museo: i monaci vi abitano, pregano e accolgono i visitatori.",
    "distance": "circa",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Sito storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "name": "Abdij Heiligenkreuz",
    "country": "Oostenrijk",
    "locale": "nl_AT",
    "title": "Abdij Heiligenkreuz – cisterciënzererfgoed in het Wienerwald | Europe Explorer",
    "description": "Ontdek de in 1133 gestichte abdij Heiligenkreuz, met een romaanse kerk, gotische kloostergang en levende cisterciënzergemeenschap.",
    "kicker": "Bijna negen eeuwen kloosterleven in het Wienerwald",
    "lead": "Tussen de bossen ten westen van Wenen ligt een cisterciënzerabdij waarvan het romaanse en gotische hart nog altijd door monniken wordt bewoond.",
    "support": "Ontdek de abdij en historische plekken in het Wienerwald op de Europe Explorer-kaart.",
    "cta": "Ontdek de abdij op de kaart",
    "storyTitle": "Een middeleeuwse abdij die nog leeft",
    "factLabel": "Wist je dat?",
    "fact": "Heiligenkreuz werd in 1133 gesticht door markgraaf Leopold III en behoort tot de oudste cisterciënzerabdijen waar nog monniken wonen.",
    "imageAlt": "Luchtfoto van de cisterciënzerabdij Heiligenkreuz in het Wienerwald",
    "tag": "ONTDEKKINGSKAART",
    "story": "In het Sattelbachdal in het Wienerwald stichtte markgraaf Leopold III in 1133 een cisterciënzerabdij op verzoek van zijn zoon Otto, die in Morimond tot de orde was toegetreden. De abdij droeg deze naam vanaf het begin; Leopold V schonk in 1188 de grote relikwie van het Heilig Kruis. De romaanse kerk werd in 1187 ingewijd; in de 13e eeuw volgde de vroeggotische kloostergang en in 1295 kwamen het hallenkoor en het fonteinhuis gereed. Het complex bewaart romaanse en gotische bouwdelen en glasramen. In de kapittelzaal ligt Frederik II de Strijdbare begraven, de laatste Babenbergse hertog (†1246). De abdij overleefde oorlogen en Ottomaanse aanvallen; in de 17e en 18e eeuw werd zij barok. Heiligenkreuz is geen museum: cisterciënzermonniken wonen en bidden hier nog steeds en ontvangen bezoekers.",
    "distance": "ca.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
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
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(t.name)}</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction','name':t.name,'description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'address':{'@type':'PostalAddress','addressLocality':'Heiligenkreuz im Wienerwald','postalCode':'2532','addressCountry':'AT'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'${escapeHtml(t.name)}',item:canonical}]}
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3453" height="2302" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
