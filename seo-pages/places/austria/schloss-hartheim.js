import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schloss-hartheim'
const DESTINATION_ID = 'at-schloss-hartheim'
const CENTER = { lat: '48.28103', lon: '14.11387', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Alkoven_Schloss_Hartheim_2005-08-18_3589.jpg/1280px-Alkoven_Schloss_Hartheim_2005-08-18_3589.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Alkoven_Schloss_Hartheim_2005-08-18_3589.jpg",
  "author": "Dralon",
  "license": "CC BY-SA 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
  "width": 1280,
  "height": 1099
}
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Schloss Hartheim",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo"
    },
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Schloss Hartheim – památník a renesanční zámek v Horním Rakousku | Europe Explorer",
    "description": "Poznejte Schloss Hartheim v Alkoven: renesanční zámek, památník obětí nacistických zločinů a výstavu Hodnota života.",
    "kicker": "Místo paměti, vzdělávání a odpovědnosti",
    "lead": "Renesanční zámek v Alkoven dnes uchovává paměť obětí nacistického vražedného centra Hartheim. Památník a vzdělávací centrum otevírá důležité otázky lidské důstojnosti a vylučování.",
    "support": "Prohlédněte si Schloss Hartheim a jeho polohu v Horním Rakousku na interaktivní mapě Europe Exploreru.",
    "cta": "Najít Schloss Hartheim na mapě",
    "storyTitle": "Zámek, jehož dějiny nesmějí být zapomenuty",
    "factLabel": "Věděli jste?",
    "fact": "První pietní místnosti vznikly v roce 1969. Současný Památník a vzdělávací centrum byl otevřen v roce 2003.",
    "imageAlt": "Renesanční zámek Schloss Hartheim v obci Alkoven, pohled od západu.",
    "officialLabel": "Oficiální stránky Památníku Schloss Hartheim",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti napříč regiony a státy.",
    "distance": "přibližně",
    "tag": "PAMĚŤ A DĚJINY",
    "officialUrl": "https://www.schloss-hartheim.at/",
    "story": "Schloss Hartheim leží v Hartheimu, části obce Alkoven západně od Lince. Renesanční podobu získal zámek na počátku 17. století; tvrz na tomto místě je doložena už roku 1287. Roku 1898 zde Hornorakouský zemský dobročinný spolek zřídil zařízení pro péči o lidi s postižením. Po nacistickém převzetí Rakouska byl spolek vyvlastněn a v letech 1940–1944 se zámek stal jedním ze šesti vražedných center programu Aktion T4. Bylo zde zavražděno přibližně 30 000 lidí s postižením či duševním onemocněním, vězňů koncentračních táborů a nuceně nasazených. První pietní místnosti vznikly roku 1969. Od roku 2003 zde působí Památník a vzdělávací centrum s výstavou „Hodnota života“, které uchovává paměť obětí a otevírá otázky lidské důstojnosti a společenské odpovědnosti."
  },
  "de": {
    "locale": "de_AT",
    "name": "Schloss Hartheim",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Ort"
    },
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Schloss Hartheim – Gedenkort und Renaissancebau in Oberösterreich | Europe Explorer",
    "description": "Entdecken Sie Schloss Hartheim in Alkoven: ein Renaissancebau, die Gedenkstätte für die Opfer der NS-Verbrechen und die Ausstellung „Wert des Lebens“.",
    "kicker": "Ein Ort des Gedenkens, Lernens und Erinnerns",
    "lead": "Das Renaissanceschloss in Alkoven bewahrt heute die Erinnerung an die Opfer der NS-Tötungsanstalt Hartheim. Der Lern- und Gedenkort regt zur Auseinandersetzung mit Menschenwürde und Ausgrenzung an.",
    "support": "Entdecken Sie Schloss Hartheim und seine Lage in Oberösterreich auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Schloss Hartheim auf der Karte finden",
    "storyTitle": "Ein Schloss als Ort der Erinnerung",
    "factLabel": "Schon gewusst?",
    "fact": "Erste Gedenkräume wurden 1969 eingerichtet. Der heutige Lern- und Gedenkort wurde 2003 eröffnet.",
    "imageAlt": "Renaissanceschloss Hartheim in Alkoven, Ansicht von Westen.",
    "officialLabel": "Offizielle Website des Lern- und Gedenkorts Schloss Hartheim",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele, nach Luftlinienentfernung über Regions- und Staatsgrenzen hinweg geordnet.",
    "distance": "ca.",
    "tag": "GEDENKEN UND GESCHICHTE",
    "officialUrl": "https://www.schloss-hartheim.at/",
    "story": "Schloss Hartheim liegt in Hartheim bei Alkoven westlich von Linz. Das Renaissanceensemble entstand im frühen 17. Jahrhundert; eine Burg ist hier schon 1287 belegt. 1898 richtete der Oberösterreichische Landeswohltätigkeitsverein eine Betreuungseinrichtung für Menschen mit Behinderungen ein. Nach dem „Anschluss“ wurde der Verein enteignet; 1940–1944 diente das Schloss als eine von sechs Tötungsanstalten der Aktion T4. Die Nationalsozialisten ermordeten hier rund 30.000 Menschen mit Behinderungen oder psychischen Erkrankungen, KZ-Häftlinge und Zwangsarbeiter. Erste Gedenkräume entstanden 1969. Seit 2003 erinnert der Lern- und Gedenkort Schloss Hartheim mit der Ausstellung „Wert des Lebens“ an die Opfer und regt zur Auseinandersetzung mit Menschenwürde, Ausgrenzung und Verantwortung an."
  },
  "en": {
    "locale": "en_AT",
    "name": "Hartheim Castle",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place"
    },
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Hartheim Castle – memorial and Renaissance landmark in Austria | Europe Explorer",
    "description": "Discover Hartheim Castle in Alkoven, a Renaissance landmark and memorial to the victims of Nazi crimes, with the Value of Life exhibition.",
    "kicker": "A place for remembrance, learning and reflection",
    "lead": "The Renaissance castle in Alkoven now preserves the memory of those murdered at the Nazi killing centre in Hartheim. Its learning and memorial centre invites reflection on human dignity and exclusion.",
    "support": "Explore Hartheim Castle and its location in Upper Austria on the interactive Europe Explorer map.",
    "cta": "Find Hartheim Castle on the map",
    "storyTitle": "A castle transformed into a place of remembrance",
    "factLabel": "Did you know?",
    "fact": "The first memorial rooms were established in 1969. The present Learning and Memorial Centre opened in 2003.",
    "imageAlt": "The Renaissance building of Hartheim Castle in Alkoven, seen from the west.",
    "officialLabel": "Official Hartheim Castle Memorial Site",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations, ranked by direct distance across regional and national borders.",
    "distance": "approx.",
    "tag": "REMEMBRANCE AND HISTORY",
    "officialUrl": "https://www.schloss-hartheim.at/en/",
    "story": "Hartheim Castle stands in Hartheim near Alkoven, west of Linz. The Renaissance palace took shape in the early seventeenth century. In 1898, the Upper Austrian State Charitable Association opened a care institution here for people with disabilities. After the Nazi annexation of Austria, the association was dispossessed and, from 1940 to 1944, the castle became one of six Aktion T4 killing centres. Around 30,000 people were murdered here, among them people with disabilities or mental illnesses, concentration-camp prisoners and forced labourers. The first memorial rooms opened in 1969. Since 2003, the Hartheim Castle Learning and Memorial Centre has commemorated the victims and presented the exhibition “Value of Life”, inviting reflection on human dignity, exclusion and social responsibility."
  },
  "es": {
    "locale": "es_AT",
    "name": "Castillo de Hartheim",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Lugar histórico",
      "museum": "Museo",
      "other": "Lugar"
    },
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Castillo de Hartheim – memorial y patrimonio renacentista | Europe Explorer",
    "description": "Descubre el castillo de Hartheim en Alkoven, su memorial a las víctimas de los crímenes nazis y la exposición El valor de la vida.",
    "kicker": "Un lugar para recordar, aprender y reflexionar",
    "lead": "El castillo renacentista de Alkoven conserva hoy la memoria de las víctimas del centro de exterminio nazi de Hartheim. Su centro de memoria invita a reflexionar sobre la dignidad humana y la exclusión.",
    "support": "Explora el castillo de Hartheim y su ubicación en Alta Austria en el mapa interactivo de Europe Explorer.",
    "cta": "Encontrar el castillo de Hartheim en el mapa",
    "storyTitle": "Un castillo convertido en lugar de memoria",
    "factLabel": "¿Sabías que…?",
    "fact": "Las primeras salas conmemorativas se crearon en 1969. El actual Centro de Aprendizaje y Memoria abrió en 2003.",
    "imageAlt": "El edificio renacentista del castillo de Hartheim en Alkoven, visto desde el oeste.",
    "officialLabel": "Sitio oficial del Memorial de Hartheim",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos, ordenados por distancia directa sin atender a fronteras regionales o nacionales.",
    "distance": "aprox.",
    "tag": "MEMORIA E HISTORIA",
    "officialUrl": "https://www.schloss-hartheim.at/en/",
    "story": "El castillo de Hartheim se encuentra en Hartheim, junto a Alkoven. Es un palacio renacentista de comienzos del siglo XVII. En 1898, la Asociación Benéfica Regional de Alta Austria abrió un centro de atención para personas con discapacidad. Tras la anexión nazi de Austria, la asociación fue expropiada y el castillo se convirtió, entre 1940 y 1944, en uno de los seis centros de exterminio de Aktion T4. Allí fueron asesinadas unas 30.000 personas con discapacidad o enfermedades mentales, prisioneros de campos de concentración y trabajadores forzados. Las primeras salas conmemorativas se habilitaron en 1969. Desde 2003, el Centro de Aprendizaje y Memoria recuerda a las víctimas con la exposición «El valor de la vida» y promueve la reflexión sobre la dignidad humana y la responsabilidad social."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Château de Hartheim",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Lieu historique",
      "museum": "Musée",
      "other": "Lieu"
    },
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Château de Hartheim – mémorial et patrimoine Renaissance | Europe Explorer",
    "description": "Découvrez le château de Hartheim à Alkoven, son mémorial dédié aux victimes des crimes nazis et l’exposition « La valeur de la vie ».",
    "kicker": "Un lieu de mémoire, d’apprentissage et de réflexion",
    "lead": "Le château Renaissance d’Alkoven conserve aujourd’hui la mémoire des personnes assassinées au centre nazi de Hartheim. Son centre de mémoire invite à réfléchir à la dignité humaine et à l’exclusion.",
    "support": "Explorez le château de Hartheim et sa situation en Haute-Autriche sur la carte interactive Europe Explorer.",
    "cta": "Localiser le château de Hartheim sur la carte",
    "storyTitle": "Un château devenu lieu de mémoire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les premières salles commémoratives ont été aménagées en 1969. Le Centre d’apprentissage et de mémoire actuel a ouvert en 2003.",
    "imageAlt": "Le château Renaissance de Hartheim à Alkoven, vu depuis l’ouest.",
    "officialLabel": "Site officiel du mémorial de Hartheim",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches, classées par distance à vol d’oiseau au-delà des frontières régionales et nationales.",
    "distance": "env.",
    "tag": "MÉMOIRE ET HISTOIRE",
    "officialUrl": "https://www.schloss-hartheim.at/en/",
    "story": "Le château de Hartheim est à Alkoven. Cet édifice Renaissance date du début du XVIIe siècle. En 1898, une association y ouvrit un établissement pour personnes handicapées. Après l’annexion de l’Autriche par les nazis, l’association fut spoliée et, de 1940 à 1944, le château devint l’un des six centres de mise à mort du programme Aktion T4. Environ 30 000 personnes y furent assassinées : des personnes handicapées ou atteintes de troubles psychiques, des détenus de camps et des travailleurs forcés. Les premières salles commémoratives furent aménagées en 1969. Depuis 2003, le Centre d’apprentissage et de mémoire présente l’exposition « La valeur de la vie », honore les victimes et invite à réfléchir à la dignité humaine et à la responsabilité collective."
  },
  "it": {
    "locale": "it_AT",
    "name": "Castello di Hartheim",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo"
    },
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Castello di Hartheim – memoriale e patrimonio rinascimentale | Europe Explorer",
    "description": "Scopri il castello di Hartheim ad Alkoven, il memoriale delle vittime dei crimini nazisti e la mostra Il valore della vita.",
    "kicker": "Un luogo di memoria, apprendimento e riflessione",
    "lead": "Il castello rinascimentale di Alkoven custodisce oggi la memoria delle persone assassinate nel centro nazista di Hartheim. Il centro di memoria invita a riflettere sulla dignità umana e sull’esclusione.",
    "support": "Esplora il castello di Hartheim e la sua posizione nell’Alta Austria sulla mappa interattiva di Europe Explorer.",
    "cta": "Trova il castello di Hartheim sulla mappa",
    "storyTitle": "Un castello trasformato in luogo della memoria",
    "factLabel": "Lo sapevi?",
    "fact": "Le prime sale commemorative furono allestite nel 1969. L’attuale Centro di apprendimento e memoria è stato inaugurato nel 2003.",
    "imageAlt": "Il castello rinascimentale di Hartheim ad Alkoven, visto da ovest.",
    "officialLabel": "Sito ufficiale del Memoriale di Hartheim",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine, ordinate per distanza in linea d’aria oltre i confini regionali e nazionali.",
    "distance": "circa",
    "tag": "MEMORIA E STORIA",
    "officialUrl": "https://www.schloss-hartheim.at/en/",
    "story": "Il castello di Hartheim si trova vicino ad Alkoven, a ovest di Linz. Il palazzo rinascimentale risale al primo Seicento. Nel 1898 l’associazione assistenziale dell’Alta Austria vi aprì una struttura per persone con disabilità. Dopo l’annessione nazista dell’Austria, l’associazione fu espropriata e, dal 1940 al 1944, il castello divenne uno dei sei centri di uccisione del programma Aktion T4. A Hartheim furono assassinate circa 30.000 persone con disabilità o malattie psichiche, prigionieri dei campi e lavoratori coatti. Le prime sale commemorative furono allestite nel 1969. Dal 2003 il Centro di apprendimento e memoria ospita la mostra «Il valore della vita», ricorda le vittime e invita a riflettere sulla dignità umana e sulla responsabilità sociale."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Kasteel Hartheim",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Monument",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
      "museum": "Museum",
      "other": "Plaats"
    },
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Kasteel Hartheim – herdenkingsplaats en renaissance-erfgoed | Europe Explorer",
    "description": "Ontdek Schloss Hartheim in Alkoven, het monument voor slachtoffers van nazi-misdaden en de tentoonstelling De waarde van het leven.",
    "kicker": "Een plek voor herinnering, leren en reflectie",
    "lead": "Het renaissancekasteel in Alkoven bewaart de herinnering aan de mensen die in het nazi-moordcentrum Hartheim werden vermoord. Het leer- en herdenkingscentrum nodigt uit tot nadenken over menselijke waardigheid en uitsluiting.",
    "support": "Ontdek Kasteel Hartheim en de ligging in Opper-Oostenrijk op de interactieve kaart van Europe Explorer.",
    "cta": "Vind Kasteel Hartheim op de kaart",
    "storyTitle": "Een kasteel dat een plek van herinnering werd",
    "factLabel": "Wist je dat?",
    "fact": "De eerste herdenkingsruimten werden in 1969 ingericht. Het huidige Leer- en Herdenkingscentrum opende in 2003.",
    "imageAlt": "Het renaissancekasteel Schloss Hartheim in Alkoven, gezien vanaf de westzijde.",
    "officialLabel": "Officiële website van het Herdenkingscentrum Hartheim",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen, gerangschikt op hemelsbrede afstand over regionale en landsgrenzen heen.",
    "distance": "ca.",
    "tag": "HERINNERING EN GESCHIEDENIS",
    "officialUrl": "https://www.schloss-hartheim.at/en/",
    "story": "Schloss Hartheim ligt in Alkoven. Het is een renaissancekasteel uit de zeventiende eeuw. In 1898 opende de Opper-Oostenrijkse liefdadigheidsvereniging hier een zorginstelling voor mensen met een beperking. Na de nationaalsocialistische annexatie werd de vereniging onteigend en diende het kasteel van 1940 tot 1944 als een van de zes moordcentra van Aktion T4. Ongeveer 30.000 mensen werden hier vermoord, onder wie mensen met een beperking of psychische aandoening, concentratiekampgevangenen en dwangarbeiders. De eerste herdenkingsruimten kwamen er in 1969. Sinds 2003 herdenkt het Leer- en Herdenkingscentrum Schloss Hartheim de slachtoffers met de tentoonstelling ‘De waarde van het leven’ en nodigt het uit tot nadenken over menselijke waardigheid en maatschappelijke verantwoordelijkheid."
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
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'LandmarksOrHistoricalBuildings','name':t.name,'alternateName':['Schloss Hartheim','Hartheim Castle','Lern- und Gedenkort Schloss Hartheim'],'description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'address':{'@type':'PostalAddress','streetAddress':'Schlossstraße 1','addressLocality':'Alkoven','postalCode':'4072','addressRegion':'Upper Austria','addressCountry':'AT'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}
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
.official-link{margin:22px 0 0}.official-link a{color:#d5ae80;text-decoration:none;border-bottom:1px solid #6f5c48;padding-bottom:3px}.official-link a:hover{color:#f2a65a}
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="1099" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div><p class="official-link"><a href="${escapeHtml(t.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
