import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/doppelkirche-haigermoos'
const DESTINATION_ID = 'at-doppelkirche-haigermoos'
const CENTER = { lat: '48.044364', lon: '12.882136', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Pfarrkirche_Haigermoos_03.jpg/1280px-Pfarrkirche_Haigermoos_03.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pfarrkirche_Haigermoos_03.jpg',
  author: 'Werner100359',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 1012
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "country": "Rakousko",
    "title": "Dvojkostelí Haigermoos – pozdně gotický kostel na dvou úrovních | Europe Explorer",
    "description": "Objevte dvojkostelí Haigermoos v Horním Rakousku: pozdně gotickou stavbu z 15. století se spodním a horním kostelem nad sebou.",
    "kicker": "Dva kostely, jeden pozdně gotický celek",
    "lead": "Na svahu v Haigermoosu stojí pozdně gotický kostel, který v jediném stavebním tělese ukrývá horní a spodní chrám.",
    "support": "Prohlédněte si dvojkostelí na jeho skutečném místě v interaktivní mapě Europe Exploreru.",
    "cta": "Najít dvojkostelí na mapě",
    "storyTitle": "Architektura, která využila svah",
    "factLabel": "Věděli jste?",
    "fact": "Horní kostel je zasvěcen svatým Petru a Pavlovi, spodní svatému Janu.",
    "imageAlt": "Pozdně gotický farní kostel Haigermoos v Horním Rakousku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Další blízké destinace vybrané podle přímé vzdálenosti.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "locale": "cs_AT",
    "story": "Farní kostel v Haigermoosu ukrývá dva samostatné bohoslužebné prostory nad sebou. Pozdně gotická stavba vznikla kolem poloviny 15. století a její neobvyklé uspořádání vysvětluje svažitý terén: spodní kostel byl zasazen do svahu a nad ním vyrostl horní chrám. Horní jednolodní prostor je zasvěcen svatým Petru a Pavlovi, zatímco spodní dvoulodní kostel svatému Janu. Obě části spojují pozdně gotické klenby a kamenné portály; vybavení připomíná také pozdější období. Neomítnuté tufové zdivo dává stavbě osobitý vzhled. Věž vysoká přibližně padesát metrů byla po zásahu bleskem roku 1775 obnovena už následujícího roku. Při návštěvě stojí za pozornost promyšlený vztah obou úrovní: stavitelé svah nevyrovnali, ale využili jej jako základ architektonického řešení. Kostel tak představuje neobvyklý příklad sakrální architektury Innviertelu a připomíná řemeslnou vynalézavost pozdního středověku.",
    "back": "",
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
    "country": "Österreich",
    "title": "Doppelkirche Haigermoos – spätgotische Kirche auf zwei Ebenen | Europe Explorer",
    "description": "Entdecken Sie die Doppelkirche Haigermoos in Oberösterreich: einen spätgotischen Bau aus dem 15. Jahrhundert mit Ober- und Unterkirche.",
    "kicker": "Zwei Kirchenräume in einem spätgotischen Bau",
    "lead": "Am Hang von Haigermoos vereint eine spätgotische Pfarrkirche eine Ober- und eine Unterkirche in einem Baukörper.",
    "support": "Finden Sie die Doppelkirche an ihrem Standort auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Doppelkirche auf der Karte finden",
    "storyTitle": "Architektur im Dialog mit dem Hang",
    "factLabel": "Schon gewusst?",
    "fact": "Die Oberkirche ist den Heiligen Petrus und Paulus, die Unterkirche dem heiligen Johannes geweiht.",
    "imageAlt": "Spätgotische Pfarrkirche von Haigermoos in Oberösterreich",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Weitere nahe Ziele, geordnet nach der direkten Entfernung.",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE",
    "locale": "de_AT",
    "story": "Die Pfarrkirche von Haigermoos vereint zwei übereinander angelegte Kirchenräume in einem Baukörper. Die spätgotische Anlage entstand um die Mitte des 15. Jahrhunderts; ihre ungewöhnliche Form erklärt sich aus der Hanglage. Die Unterkirche wurde in den Hang eingebaut, darüber erhebt sich die Oberkirche. Der obere, einschiffige Raum ist den Heiligen Petrus und Paulus geweiht, die zweischiffige Unterkirche dem heiligen Johannes. Beide Ebenen besitzen spätgotische Gewölbe und steinerne Portale; die Ausstattung zeigt auch jüngere Kunstformen. Das unverputzte Tuffsteinmauerwerk verleiht dem Bau ein markantes Erscheinungsbild. Der rund fünfzig Meter hohe Turm wurde 1775 durch einen Blitzschlag beschädigt und bereits 1776 wiederhergestellt. Besonders eindrucksvoll ist das Zusammenspiel der beiden Räume: Die Geländeneigung wurde nicht ausgeglichen, sondern zur Grundlage der architektonischen Lösung gemacht. So erzählt das Gotteshaus auf engem Raum von spätgotischer Baukunst und der Geschichte des Innviertels. Es ist ein prägnantes Wahrzeichen der kleinen Gemeinde und ein lohnendes Ziel für alle, die ungewöhnliche Sakralarchitektur entdecken möchten.",
    "back": "",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "country": "Austria",
    "title": "Haigermoos Double Church – a late Gothic church on two levels | Europe Explorer",
    "description": "Discover Haigermoos Double Church in Upper Austria, a fifteenth-century late Gothic building with an upper and a lower church.",
    "kicker": "Two churches within one late Gothic building",
    "lead": "On a hillside in Haigermoos, a late Gothic parish church brings an upper and a lower place of worship together under one roof.",
    "support": "Locate the double church in its setting on the interactive Europe Explorer map.",
    "cta": "Find the church on the map",
    "storyTitle": "Architecture shaped by the hillside",
    "factLabel": "Did you know?",
    "fact": "The upper church is dedicated to Saints Peter and Paul; the lower church to Saint John.",
    "imageAlt": "Late Gothic parish church of Haigermoos in Upper Austria",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Other nearby destinations, ranked by straight-line distance.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "locale": "en_AT",
    "story": "Haigermoos parish church brings two places of worship together, one directly above the other, within a single building. The late Gothic complex took shape around the middle of the fifteenth century, and its unusual arrangement responds to the sloping ground. The lower church is built into the hillside, while the upper church rises above it. The upper, single-aisled space is dedicated to Saints Peter and Paul; the lower, two-aisled church is dedicated to Saint John. Both levels retain late Gothic vaulting and stone portals, while their furnishings reflect later periods. Unrendered tuff stone gives the exterior a distinctive character. The tower, about fifty metres high, was struck by lightning in 1775 and rebuilt the following year. The most compelling feature is the relationship between the two interiors: the builders did not flatten the terrain but made the slope the organising principle of the design. The result is an unusual expression of late Gothic architecture in the Innviertel. It remains the defining landmark of the village and rewards visitors interested in the inventive ways historic buildings respond to their landscape.",
    "back": "",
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
    "country": "Austria",
    "title": "Iglesia doble de Haigermoos – templo gótico en dos niveles | Europe Explorer",
    "description": "Descubre la iglesia doble de Haigermoos, en Alta Austria: un edificio gótico tardío del siglo XV con iglesia superior e inferior.",
    "kicker": "Dos iglesias dentro de un solo edificio gótico",
    "lead": "En una ladera de Haigermoos, una iglesia parroquial gótica reúne dos espacios de culto superpuestos bajo un mismo techo.",
    "support": "Localiza la iglesia doble en su entorno con el mapa interactivo de Europe Explorer.",
    "cta": "Encontrar la iglesia en el mapa",
    "storyTitle": "Una arquitectura adaptada a la pendiente",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia superior está dedicada a san Pedro y san Pablo; la inferior, a san Juan.",
    "imageAlt": "Iglesia parroquial gótica tardía de Haigermoos en Alta Austria",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Otros destinos cercanos ordenados por distancia en línea recta.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "locale": "es_AT",
    "story": "La iglesia parroquial de Haigermoos reúne dos espacios de culto superpuestos dentro de un mismo edificio. El conjunto gótico tardío se construyó hacia mediados del siglo XV y su forma poco habitual responde a la pendiente del terreno: la iglesia inferior se integró en la ladera y sobre ella se levantó la iglesia superior. El espacio superior, de una sola nave, está dedicado a san Pedro y san Pablo; el inferior, de dos naves, a san Juan. Ambos conservan bóvedas góticas tardías y portadas de piedra, mientras que su decoración incorpora elementos posteriores. La mampostería de toba sin revocar aporta al exterior una textura sobria. La torre, de unos cincuenta metros, sufrió daños por un rayo en 1775 y fue reconstruida al año siguiente. Lo más singular es la relación entre los dos niveles: los constructores aprovecharon el desnivel en lugar de ocultarlo y lo convirtieron en la idea central del edificio. Así, la iglesia ofrece una lectura poco común de la arquitectura sacra del Innviertel. Sigue siendo el principal hito del pueblo y una visita interesante para quien aprecia la arquitectura adaptada al paisaje.",
    "back": "",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "country": "Autriche",
    "title": "Église double de Haigermoos – édifice gothique sur deux niveaux | Europe Explorer",
    "description": "Découvrez l’église double de Haigermoos en Haute-Autriche, un édifice gothique tardif du XVe siècle composé d’une église haute et basse.",
    "kicker": "Deux églises réunies dans un édifice gothique",
    "lead": "Sur un versant de Haigermoos, une église paroissiale gothique tardive réunit deux espaces de culte superposés.",
    "support": "Repérez l’église double dans son environnement sur la carte interactive Europe Explorer.",
    "cta": "Localiser l’église sur la carte",
    "storyTitle": "Une architecture conçue pour la pente",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église supérieure est dédiée aux saints Pierre et Paul ; l’église inférieure à saint Jean.",
    "imageAlt": "Église paroissiale gothique tardive de Haigermoos en Haute-Autriche",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "D’autres destinations proches, classées par distance à vol d’oiseau.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "locale": "fr_AT",
    "story": "L’église paroissiale de Haigermoos réunit deux espaces de culte superposés dans un même édifice. L’ensemble gothique tardif fut construit vers le milieu du XVe siècle et sa forme inhabituelle s’explique par la pente du terrain : l’église inférieure est intégrée au versant, tandis que l’église supérieure s’élève au-dessus. La nef supérieure, à vaisseau unique, est dédiée aux saints Pierre et Paul ; l’église inférieure, à deux nefs, à saint Jean. Les deux niveaux conservent des voûtes gothiques tardives et des portails de pierre, tandis que le mobilier témoigne de périodes ultérieures. La maçonnerie en tuf laissée apparente donne à l’ensemble une présence sobre. La tour, haute d’environ cinquante mètres, fut endommagée par la foudre en 1775 puis reconstruite dès l’année suivante. L’intérêt majeur réside dans l’articulation des deux espaces : les bâtisseurs ont fait de la déclivité le principe même du projet. L’église constitue ainsi un témoignage original de l’architecture religieuse du Innviertel. Elle demeure le repère du village et mérite le détour pour son adaptation ingénieuse au terrain.",
    "back": "",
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
    "country": "Austria",
    "title": "Chiesa doppia di Haigermoos – edificio gotico su due livelli | Europe Explorer",
    "description": "Scopri la chiesa doppia di Haigermoos, in Alta Austria: un edificio tardogotico del XV secolo con una chiesa superiore e una inferiore.",
    "kicker": "Due chiese in un unico edificio tardogotico",
    "lead": "Su un pendio di Haigermoos, una chiesa parrocchiale tardogotica riunisce due spazi di culto sovrapposti.",
    "support": "Individua la chiesa doppia nel suo contesto sulla mappa interattiva di Europe Explorer.",
    "cta": "Trova la chiesa sulla mappa",
    "storyTitle": "Un’architettura modellata dal pendio",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa superiore è dedicata ai santi Pietro e Paolo; quella inferiore a san Giovanni.",
    "imageAlt": "Chiesa parrocchiale tardogotica di Haigermoos in Alta Austria",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Altre destinazioni vicine, ordinate per distanza in linea d’aria.",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "locale": "it_AT",
    "story": "La chiesa parrocchiale di Haigermoos riunisce due spazi di culto sovrapposti all’interno dello stesso edificio. Il complesso tardogotico fu realizzato verso la metà del XV secolo e la sua forma insolita deriva dalla pendenza del terreno: la chiesa inferiore è inserita nel pendio, mentre quella superiore sorge sopra di essa. L’ambiente superiore, a navata unica, è dedicato ai santi Pietro e Paolo; quello inferiore, a due navate, a san Giovanni. Entrambi conservano volte tardogotiche e portali in pietra, mentre gli arredi testimoniano epoche successive. La muratura in tufo lasciata a vista conferisce all’edificio un aspetto sobrio e caratteristico. La torre, alta circa cinquanta metri, fu danneggiata da un fulmine nel 1775 e ricostruita già l’anno seguente. L’aspetto più interessante è il rapporto tra i due livelli: gli architetti non eliminarono il dislivello, ma lo trasformarono nel principio costruttivo della chiesa. Ne risulta una testimonianza particolare dell’architettura sacra tardogotica dell’Innviertel. È ancora oggi il principale riferimento visivo del paese e merita una visita per la sua soluzione architettonica insolita.",
    "back": "",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "country": "Oostenrijk",
    "title": "Dubbelkerk van Haigermoos – laatgotische kerk op twee niveaus | Europe Explorer",
    "description": "Ontdek de dubbelkerk van Haigermoos in Opper-Oostenrijk: een laatgotisch gebouw uit de vijftiende eeuw met een boven- en benedenkerk.",
    "kicker": "Twee kerkruimten in één laatgotisch gebouw",
    "lead": "Op een helling in Haigermoos verenigt een laatgotische parochiekerk een bovenkerk en een benedenkerk onder één dak.",
    "support": "Bekijk de dubbelkerk op haar eigen locatie met de interactieve kaart van Europe Explorer.",
    "cta": "Vind de kerk op de kaart",
    "storyTitle": "Architectuur gevormd door de helling",
    "factLabel": "Wist je dat?",
    "fact": "De bovenkerk is gewijd aan Petrus en Paulus; de benedenkerk aan Johannes.",
    "imageAlt": "Laatgotische parochiekerk van Haigermoos in Opper-Oostenrijk",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Andere bestemmingen in de buurt, gerangschikt op hemelsbrede afstand.",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "locale": "nl_AT",
    "story": "De parochiekerk van Haigermoos brengt twee boven elkaar gelegen gebedsruimten samen in één gebouw. Het laatgotische complex ontstond rond het midden van de vijftiende eeuw; de bijzondere vorm volgt uit de helling van het terrein. De benedenkerk is in de heuvel gebouwd en daarboven staat de bovenkerk. De bovenkerk heeft één schip en is gewijd aan Petrus en Paulus; de benedenkerk heeft twee schepen en is gewijd aan Johannes. Beide ruimten bewaren laatgotische gewelven en stenen portalen, terwijl het interieur ook latere kunstvormen toont. Het ongepleisterde tufsteen geeft het gebouw een sobere, herkenbare uitstraling. De toren is ongeveer vijftig meter hoog. Nadat de bliksem in 1775 schade veroorzaakte, werd hij al in 1776 herbouwd. Het meest bijzondere is de manier waarop de twee kerkruimten met elkaar verbonden zijn. De bouwmeesters verborgen het hoogteverschil niet, maar maakten de helling tot uitgangspunt van het ontwerp. Daardoor is de kerk een opvallend voorbeeld van laatgotische religieuze architectuur in het Innviertel. Ze vormt nog altijd het herkenningspunt van het dorp en is een bezoek waard voor liefhebbers van bijzondere historische bouwkunst.",
    "back": "",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Te ontdekken plek"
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
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Doppelkirche Haigermoos</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'Church','name':'Doppelkirche Haigermoos','description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'address':{'@type':'PostalAddress','addressLocality':'Haigermoos','postalCode':'5124','addressCountry':'AT'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Doppelkirche Haigermoos',item:canonical}]}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Doppelkirche Haigermoos</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5061" height="4000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
