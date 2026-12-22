import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

// Standalone abbey landmark: intentionally independent of the municipality node.
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/semmeringbahn-unesco'
const DESTINATION_ID = 'at-semmeringbahn-unesco'
const CENTER = { lat: '47.657130', lon: '15.805550', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Breitenstein_-_Semmeringbahn%2C_Viadukt_Kalte_Rinne.JPG/1280px-Breitenstein_-_Semmeringbahn%2C_Viadukt_Kalte_Rinne.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Breitenstein_-_Semmeringbahn,_Viadukt_Kalte_Rinne.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 712
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "name": "Semmeringská železnice – UNESCO",
    "country": "Rakousko",
    "locale": "cs_AT",
    "title": "Semmeringská železnice UNESCO – viadukty a alpské inženýrství | Europe Explorer",
    "description": "Objevte 41 kilometrů Semmeringské železnice zapsané na seznamu UNESCO. Viadukty, tunely a horská krajina mezi Gloggnitzem a Mürzzuschlagem.",
    "kicker": "Železniční mistrovské dílo vytesané do Alp",
    "lead": "Mezi Gloggnitzem a Mürzzuschlagem překonává historická horská železnice strmé svahy, údolí i skalní stěny. Její viadukty a tunely změnily možnosti železniční dopravy a dodnes tvoří živou součást alpské krajiny.",
    "support": "Prohlédněte si na mapě Europe Exploreru trasu UNESCO a její nejvýraznější stavby v horském terénu.",
    "cta": "Prozkoumat železnici na mapě",
    "storyTitle": "Trať, která překonala technické hranice své doby",
    "factLabel": "Věděli jste?",
    "fact": "Semmeringská železnice byla roku 1998 první železniční tratí zapsanou na seznam světového dědictví UNESCO.",
    "imageAlt": "Souprava Railjet přejíždí dvoupatrový viadukt Kalte Rinne na Semmeringské železnici",
    "tag": "MAPA OBJEVOVÁNÍ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "story": "Semmeringská železnice vznikla v letech 1848 až 1854 jako náročné spojení přes hlavní hřeben Alp mezi Gloggnitzem a Mürzzuschlagem. Projekt vedl inženýr Carl Ritter von Ghega, který musel vyřešit prudké sklony, ostré oblouky i stavbu v obtížném horském terénu. Na 41 kilometrech se trať opírá o soustavu tunelů, viaduktů, mostů a opěrných zdí; UNESCO popisuje 14 tunelů, 16 viaduktů a více než sto klenutých průchodů. Mezi nejpůsobivější stavby patří dvoupatrový viadukt Kalte Rinne a oblouky v údolí Adlitzgraben. Železnice zůstala v provozu i po elektrifikaci a její technická kontinuita je součástí její hodnoty. Snazší dostupnost hor zároveň přivedla do oblasti hotely a vily letní rekreace. Roku 1998 získala trať zápis na seznam UNESCO podle kritérií (ii) a (iv).",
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
    "name": "Semmeringbahn – UNESCO-Welterbe",
    "country": "Österreich",
    "locale": "de_AT",
    "title": "Semmeringbahn – UNESCO-Welterbe und alpine Ingenieurskunst | Europe Explorer",
    "description": "Entdecken Sie die 41 Kilometer lange Semmeringbahn: Viadukte, Tunnel und alpine Landschaft zwischen Gloggnitz und Mürzzuschlag, ausgezeichnet als UNESCO-Welterbe.",
    "kicker": "Ein Meisterwerk des Eisenbahnbaus in den Alpen",
    "lead": "Zwischen Gloggnitz und Mürzzuschlag überwindet die historische Gebirgsbahn steile Hänge, Täler und Felswände. Ihre Viadukte und Tunnel veränderten den Eisenbahnbau und prägen bis heute die alpine Kulturlandschaft.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die UNESCO-Strecke und ihre markanten Bauwerke im Gebirge.",
    "cta": "Bahnstrecke auf der Karte entdecken",
    "storyTitle": "Eine Bahn, die technische Grenzen überwand",
    "factLabel": "Schon gewusst?",
    "fact": "1998 wurde die Semmeringbahn als erste Eisenbahnstrecke in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Ein Railjet überquert das zweistöckige Kalte-Rinne-Viadukt der Semmeringbahn",
    "tag": "ENTDECKUNGSKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "story": "Die Semmeringbahn entstand zwischen 1848 und 1854 als anspruchsvolle Verbindung über den Alpenhauptkamm zwischen Gloggnitz und Mürzzuschlag. Die Planung leitete der Ingenieur Carl Ritter von Ghega. Er musste steile Neigungen, enge Kurven und den Bau in schwierigem Gebirgsgelände bewältigen. Auf 41 Kilometern verbindet die Strecke Tunnel, Viadukte, Brücken und Stützmauern; die UNESCO nennt 14 Tunnel, 16 Viadukte und mehr als hundert gewölbte Durchlässe. Zu den eindrucksvollsten Bauwerken zählen das zweistöckige Kalte-Rinne-Viadukt und die Bögen im Adlitzgraben. Die Bahn blieb auch nach ihrer Elektrifizierung in Betrieb; diese Kontinuität gehört zu ihrem Denkmalwert. Die bessere Erreichbarkeit veränderte auch die Region: Hotels und Villen der Sommerfrische entstanden entlang der Strecke.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturraum",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckenswertes Ziel"
    }
  },
  "en": {
    "name": "Semmering Railway – UNESCO",
    "country": "Austria",
    "locale": "en_AT",
    "title": "Semmering Railway – UNESCO World Heritage and Alpine engineering | Europe Explorer",
    "description": "Explore the 41-kilometre Semmering Railway, a UNESCO World Heritage landmark of viaducts, tunnels and mountain scenery between Gloggnitz and Mürzzuschlag.",
    "kicker": "A railway engineering landmark across the Alps",
    "lead": "Between Gloggnitz and Mürzzuschlag, this historic mountain railway crosses steep slopes, valleys and rock faces. Its viaducts and tunnels transformed railway engineering and remain part of a living Alpine landscape.",
    "support": "Explore the UNESCO railway route and its remarkable mountain structures on the Europe Explorer map.",
    "cta": "Explore the railway on the map",
    "storyTitle": "A railway that overcame the limits of its age",
    "factLabel": "Did you know?",
    "fact": "In 1998, the Semmering Railway became the first railway line to be inscribed on the UNESCO World Heritage List.",
    "imageAlt": "A Railjet crosses the double-deck Kalte Rinne Viaduct on the Semmering Railway",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "story": "Built between 1848 and 1854, the Semmering Railway created a demanding crossing of the Alpine ridge between Gloggnitz and Mürzzuschlag. Engineer Carl Ritter von Ghega led the project, solving problems of steep gradients, tight curves and construction in difficult mountain terrain. Across 41 kilometres, the line relies on tunnels, viaducts, bridges and retaining walls; UNESCO records 14 tunnels, 16 viaducts and more than a hundred arched passages. Among its most striking works are the double-deck Kalte Rinne Viaduct and the sweeping arches of the Adlitzgraben. The railway remains in service after electrification, and this continuity is part of its heritage value. The easier journey into the mountains also encouraged hotels and summer villas along the route.",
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
    "name": "Ferrocarril de Semmering – UNESCO",
    "country": "Austria",
    "locale": "es_AT",
    "title": "Ferrocarril de Semmering – Patrimonio Mundial de la UNESCO | Europe Explorer",
    "description": "Descubre los 41 kilómetros del ferrocarril de Semmering, con viaductos, túneles y paisaje alpino entre Gloggnitz y Mürzzuschlag, reconocido por la UNESCO.",
    "kicker": "Una obra maestra ferroviaria en los Alpes",
    "lead": "Entre Gloggnitz y Mürzzuschlag, este histórico ferrocarril de montaña atraviesa laderas escarpadas, valles y paredes rocosas. Sus viaductos y túneles transformaron la ingeniería ferroviaria y siguen formando parte del paisaje alpino.",
    "support": "Explora en el mapa de Europe Explorer la ruta de la UNESCO y sus extraordinarias construcciones de montaña.",
    "cta": "Explorar el ferrocarril en el mapa",
    "storyTitle": "Una línea que superó los límites técnicos de su época",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1998, el ferrocarril de Semmering fue la primera línea ferroviaria inscrita en la Lista del Patrimonio Mundial de la UNESCO.",
    "imageAlt": "Un Railjet cruza el viaducto de dos niveles de Kalte Rinne en el ferrocarril de Semmering",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "story": "Construido entre 1848 y 1854, el ferrocarril de Semmering abrió un difícil paso por la divisoria alpina entre Gloggnitz y Mürzzuschlag. El ingeniero Carl Ritter von Ghega dirigió el proyecto y resolvió los retos de las fuertes pendientes, las curvas cerradas y la construcción en terreno montañoso. En sus 41 kilómetros, la línea combina túneles, viaductos, puentes y muros de contención; la UNESCO registra 14 túneles, 16 viaductos y más de cien pasos abovedados. Entre sus obras más impresionantes destacan el viaducto de dos niveles de Kalte Rinne y los arcos del valle de Adlitzgraben. La línea continúa en servicio tras su electrificación, y esa continuidad forma parte de su valor patrimonial. El nuevo acceso también favoreció hoteles y villas de verano en las montañas.",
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
    "name": "Chemin de fer de Semmering – UNESCO",
    "country": "Autriche",
    "locale": "fr_AT",
    "title": "Chemin de fer de Semmering – patrimoine mondial de l’UNESCO | Europe Explorer",
    "description": "Découvrez les 41 kilomètres du chemin de fer de Semmering, ses viaducs, tunnels et paysages alpins entre Gloggnitz et Mürzzuschlag, inscrits par l’UNESCO.",
    "kicker": "Un chef-d’œuvre ferroviaire au cœur des Alpes",
    "lead": "Entre Gloggnitz et Mürzzuschlag, cette ligne historique de montagne franchit des pentes abruptes, des vallées et des parois rocheuses. Ses viaducs et tunnels ont transformé l’ingénierie ferroviaire et marquent toujours le paysage alpin.",
    "support": "Explorez sur la carte Europe Explorer l’itinéraire UNESCO et ses ouvrages remarquables en montagne.",
    "cta": "Explorer la ligne sur la carte",
    "storyTitle": "Une ligne qui repoussa les limites techniques de son époque",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1998, le chemin de fer de Semmering est devenu la première ligne ferroviaire inscrite au patrimoine mondial de l’UNESCO.",
    "imageAlt": "Un Railjet franchit le viaduc à deux niveaux de Kalte Rinne sur la ligne de Semmering",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "story": "Construit entre 1848 et 1854, le chemin de fer de Semmering a ouvert un passage difficile à travers la chaîne alpine entre Gloggnitz et Mürzzuschlag. L’ingénieur Carl Ritter von Ghega dirigea le projet et dut résoudre les problèmes des fortes pentes, des courbes serrées et du chantier en terrain montagneux. Sur 41 kilomètres, la ligne associe tunnels, viaducs, ponts et murs de soutènement ; l’UNESCO recense 14 tunnels, 16 viaducs et plus d’une centaine de passages voûtés. Parmi les ouvrages les plus remarquables figurent le viaduc à deux niveaux de Kalte Rinne et les arches de l’Adlitzgraben. La ligne reste en service après son électrification, une continuité qui fait partie de sa valeur patrimoniale. L’accès facilité favorisa aussi les hôtels et villas de villégiature en montagne.",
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
    "name": "Ferrovia del Semmering – UNESCO",
    "country": "Austria",
    "locale": "it_AT",
    "title": "Ferrovia del Semmering – Patrimonio mondiale UNESCO | Europe Explorer",
    "description": "Scopri i 41 chilometri della ferrovia del Semmering, tra viadotti, gallerie e paesaggi alpini da Gloggnitz a Mürzzuschlag, riconosciuti dall’UNESCO.",
    "kicker": "Un capolavoro ferroviario attraverso le Alpi",
    "lead": "Tra Gloggnitz e Mürzzuschlag, questa storica ferrovia di montagna supera pendii ripidi, vallate e pareti rocciose. Viadotti e gallerie rivoluzionarono l’ingegneria ferroviaria e fanno ancora parte del paesaggio alpino.",
    "support": "Esplora sulla mappa di Europe Explorer il percorso UNESCO e le sue straordinarie opere in montagna.",
    "cta": "Esplora la ferrovia sulla mappa",
    "storyTitle": "Una linea che superò i limiti tecnici del suo tempo",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1998 la ferrovia del Semmering fu la prima linea ferroviaria iscritta nella Lista del Patrimonio Mondiale UNESCO.",
    "imageAlt": "Un Railjet attraversa il viadotto a due livelli di Kalte Rinne sulla ferrovia del Semmering",
    "tag": "MAPPA DI SCOPERTA",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini nazionali.",
    "distance": "circa",
    "story": "Costruita tra il 1848 e il 1854, la ferrovia del Semmering aprì un difficile passaggio attraverso la dorsale alpina tra Gloggnitz e Mürzzuschlag. L’ingegnere Carl Ritter von Ghega guidò il progetto, affrontando pendenze elevate, curve strette e cantieri in un ambiente montano complesso. Nei suoi 41 chilometri la linea combina gallerie, viadotti, ponti e muri di sostegno; l’UNESCO registra 14 gallerie, 16 viadotti e oltre cento passaggi ad arco. Tra le opere più spettacolari figurano il viadotto a due livelli di Kalte Rinne e le arcate dell’Adlitzgraben. La ferrovia è rimasta in servizio anche dopo l’elettrificazione, e questa continuità contribuisce al suo valore storico. La nuova accessibilità favorì alberghi e ville di villeggiatura.",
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
    "name": "Semmeringspoorweg – UNESCO",
    "country": "Oostenrijk",
    "locale": "nl_AT",
    "title": "Semmeringspoorweg – UNESCO-werelderfgoed en alpine techniek | Europe Explorer",
    "description": "Ontdek de 41 kilometer lange Semmeringspoorweg met viaducten, tunnels en Alpenlandschap tussen Gloggnitz en Mürzzuschlag, erkend door UNESCO.",
    "kicker": "Een spoorwegtechnisch meesterwerk door de Alpen",
    "lead": "Tussen Gloggnitz en Mürzzuschlag doorkruist deze historische bergspoorlijn steile hellingen, dalen en rotswanden. De viaducten en tunnels veranderden de spoorwegbouw en maken nog altijd deel uit van het levende Alpenlandschap.",
    "support": "Verken op de kaart van Europe Explorer de UNESCO-route en haar indrukwekkende bouwwerken in de bergen.",
    "cta": "Ontdek de spoorlijn op de kaart",
    "storyTitle": "Een spoorlijn die de technische grenzen van haar tijd verlegde",
    "factLabel": "Wist je dat?",
    "fact": "In 1998 werd de Semmeringspoorweg de eerste spoorlijn op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Een Railjet rijdt over het dubbeldeksviaduct Kalte Rinne van de Semmeringspoorweg",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht landsgrenzen.",
    "distance": "ca.",
    "story": "De Semmeringspoorweg werd tussen 1848 en 1854 aangelegd als een uitdagende verbinding over de Alpenkam tussen Gloggnitz en Mürzzuschlag. Ingenieur Carl Ritter von Ghega leidde het project en loste problemen op met steile hellingen, scherpe bochten en bouwen in moeilijk bergterrein. Over 41 kilometer verbindt de lijn tunnels, viaducten, bruggen en keermuren; UNESCO vermeldt 14 tunnels, 16 viaducten en meer dan honderd gewelfde doorgangen. Tot de indrukwekkendste bouwwerken behoren het dubbeldeksviaduct Kalte Rinne en de bogen in de Adlitzgraben. De spoorlijn bleef na de elektrificatie in gebruik; die continuïteit is onderdeel van haar erfgoedwaarde. De betere bereikbaarheid bracht ook hotels en zomervilla’s naar de bergen.",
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
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(t.name)+'</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction','name':t.name,'description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':47.648778,'longitude':15.827972},'containedInPlace':{'@type':'Country','name':t.country}},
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3810" height="2120" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
