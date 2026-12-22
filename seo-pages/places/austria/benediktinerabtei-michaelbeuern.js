import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/benediktinerabtei-michaelbeuern'
const DESTINATION_ID = 'at-benediktinerabtei-michaelbeuern'
const CENTER = { lat: '48.020300', lon: '13.029700', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dorfbeuern_benediktinerabtei_michaelbeuern.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Dorfbeuern_benediktinerabtei_michaelbeuern.jpg',
  author: 'Arne Müseler / arne-mueseler.com',
  license: 'CC BY-SA 3.0 DE',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en'
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "title": "Klášter Michaelbeuern – benediktinské opatství v Salcbursku | Europe Explorer",
    "description": "Objevte opatství Michaelbeuern: románský kostel vysvěcený roku 1072, barokní umění, knihovnu a staletou benediktinskou tradici.",
    "kicker": "Téměř třináct století klášterního života v Salcbursku",
    "lead": "V mírné krajině salcburského Flachgau leží opatství Michaelbeuern, jeden z nejstarších benediktinských klášterů Rakouska. Jeho kostel, barokní umění a tradice vzdělávání i duchovní služby tvoří pozoruhodný celek.",
    "support": "Na mapě Europe Exploreru najdete klášterní areál v jeho skutečné poloze severně od Salcburku.",
    "cta": "Najít klášter na mapě",
    "storyTitle": "Od rané mnišské cely k významnému kulturnímu centru",
    "factLabel": "Věděli jste?",
    "fact": "Klášterní kostel byl vysvěcen roku 1072 a opatství uchovává rukopis obří Bible zhruba z roku 1140.",
    "imageAlt": "Benediktinské opatství Michaelbeuern s kostelem a klášterním areálem",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Počátky Michaelbeuernu sahají do raného středověku: podle klášterní tradice zde kolem roku 736 existovala mnišská cela, přesné datum založení však není jisté. Po přerušení klášterního života během uherských válek začala obnova roku 977. Významným mezníkem bylo vysvěcení románské baziliky 18. července 1072, při němž se opatství stalo důležitým duchovním centrem salcburského kraje. Za opata Walthera ve 12. století získalo klášter mimořádnou rukopisnou památku: obří Bibli, sepsanou přibližně kolem roku 1140. V dalších staletích se mniši věnovali pastoraci, vzdělávání i správě rozsáhlého hospodářství. Po krizích pozdního středověku se klášter znovu rozvíjel a v 17. a 18. století získal dnešní barokní podobu řady budov a uměleckých interiérů.",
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
    "locale": "de_AT",
    "country": "Österreich",
    "title": "Benediktinerabtei Michaelbeuern – Klostertradition im Salzburger Land | Europe Explorer",
    "description": "Entdecken Sie Michaelbeuern: die 1072 geweihte romanische Kirche, Barockkunst, Bibliothek und eine jahrhundertealte Benediktinertradition.",
    "kicker": "Fast dreizehn Jahrhunderte klösterliches Leben im Salzburger Flachgau",
    "lead": "In den sanften Hügeln des Salzburger Flachgaus liegt die Abtei Michaelbeuern, eines der ältesten Benediktinerklöster Österreichs. Kirche, barocke Kunst und die lange Tradition von Bildung und Seelsorge prägen die Anlage.",
    "support": "Die Europe-Explorer-Karte führt Sie direkt zur Abtei nördlich von Salzburg.",
    "cta": "Abtei auf der Karte finden",
    "storyTitle": "Von der frühen Mönchszelle zu einem Kulturzentrum",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stiftskirche wurde 1072 geweiht; die Abtei bewahrt eine um 1140 entstandene Riesenbibel.",
    "imageAlt": "Benediktinerabtei Michaelbeuern mit Kirche und Klosteranlage",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Die Anfänge Michaelbeuerns reichen ins frühe Mittelalter zurück: Nach der Klostertradition bestand hier um 736 eine Mönchszelle, das genaue Gründungsjahr ist jedoch nicht gesichert. Nach einer Unterbrechung während der Ungarnkriege begann 977 der Wiederaufbau. Ein bedeutender Höhepunkt war die Weihe der romanischen Basilika am 18. Juli 1072, die Michaelbeuern zu einem wichtigen geistlichen Zentrum im Salzburger Land machte. Unter Abt Walther im 12. Jahrhundert gelangte eine außergewöhnliche Handschrift in die Abtei: die nach ihm benannte Riesenbibel, die um 1140 geschrieben wurde. In den folgenden Jahrhunderten übernahmen die Mönche Seelsorge, Bildungsaufgaben und die Verwaltung des Klosterbesitzes. Nach Krisen im Spätmittelalter entwickelte sich das Stift erneut; im 17. und 18.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "distance": "ca.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    },
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "title": "Michaelbeuern Abbey – Benedictine heritage in Salzburg | Europe Explorer",
    "description": "Explore Michaelbeuern Abbey: its Romanesque church consecrated in 1072, Baroque art, historic library and centuries of Benedictine life.",
    "kicker": "Nearly thirteen centuries of monastic life in Salzburg’s Flachgau",
    "lead": "Set among the gentle hills of Salzburg’s Flachgau, Michaelbeuern Abbey is one of Austria’s oldest Benedictine monasteries. Its church, Baroque art and tradition of education and pastoral service form a remarkable ensemble.",
    "support": "Explore the abbey north of Salzburg in its real location on the Europe Explorer map.",
    "cta": "Find the abbey on the map",
    "storyTitle": "From an early monastic cell to a centre of culture",
    "factLabel": "Did you know?",
    "fact": "The abbey church was consecrated in 1072, and the monastery preserves a giant Bible manuscript created around 1140.",
    "imageAlt": "Michaelbeuern Benedictine Abbey with its church and monastery buildings",
    "back": "Back to the Austria guide",
    "story": "Michaelbeuern’s origins reach into the early Middle Ages: according to the abbey’s tradition, a monastic cell existed here around 736, although the exact foundation date is uncertain. After monastic life was interrupted during the Hungarian invasions, rebuilding began in 977. A major milestone came on 18 July 1072, when the Romanesque basilica was consecrated and the abbey emerged as an important spiritual centre in the Salzburg region. In the twelfth century, Abbot Walther acquired an extraordinary manuscript, the giant Bible named after him, written around 1140. Over later centuries the monks served surrounding parishes, supported education and managed the abbey’s lands. The abbey still links spiritual life with education and hospitality for its wider community.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "distance": "about",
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
    "locale": "es_AT",
    "country": "Austria",
    "title": "Abadía de Michaelbeuern – tradición benedictina en Salzburgo | Europe Explorer",
    "description": "Descubre Michaelbeuern: iglesia románica consagrada en 1072, arte barroco, biblioteca histórica y siglos de vida benedictina.",
    "kicker": "Casi trece siglos de vida monástica en el Flachgau salburgués",
    "lead": "Entre las suaves colinas del Flachgau de Salzburgo se encuentra la abadía de Michaelbeuern, uno de los monasterios benedictinos más antiguos de Austria. Su iglesia, el arte barroco y la tradición de educación y atención pastoral forman un conjunto singular.",
    "support": "Explora la abadía, al norte de Salzburgo, en su ubicación real en el mapa de Europe Explorer.",
    "cta": "Encontrar la abadía en el mapa",
    "storyTitle": "De una primera celda monástica a un centro cultural",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia abacial fue consagrada en 1072 y el monasterio conserva una Biblia monumental manuscrita hacia 1140.",
    "imageAlt": "Abadía benedictina de Michaelbeuern con su iglesia y edificios monásticos",
    "back": "Volver a la guía de Austria",
    "story": "Los orígenes de Michaelbeuern se remontan a la Alta Edad Media: según la tradición de la abadía, hacia 736 ya existía aquí una celda monástica, aunque no se conoce con certeza la fecha de fundación. Tras la interrupción de la vida conventual durante las guerras contra los húngaros, la reconstrucción comenzó en 977. Un momento decisivo fue la consagración de la basílica románica el 18 de julio de 1072, que convirtió al monasterio en un importante centro espiritual de la región de Salzburgo. En el siglo XII, el abad Walther adquirió un manuscrito excepcional: la Biblia monumental que lleva su nombre, escrita alrededor de 1140. En los siglos siguientes, los monjes atendieron parroquias cercanas, impulsaron la educación y administraron las propiedades de la abadía.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "distance": "aprox.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    },
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "title": "Abbaye bénédictine de Michaelbeuern – héritage monastique à Salzbourg | Europe Explorer",
    "description": "Découvrez Michaelbeuern : église romane consacrée en 1072, art baroque, bibliothèque historique et tradition bénédictine.",
    "kicker": "Près de treize siècles de vie monastique dans le Flachgau de Salzbourg",
    "lead": "Au milieu des collines douces du Flachgau salzbourgeois se trouve l’abbaye de Michaelbeuern, l’un des plus anciens monastères bénédictins d’Autriche. Son église, son art baroque et sa tradition d’éducation et de pastorale forment un ensemble remarquable.",
    "support": "Explorez l’abbaye, au nord de Salzbourg, à son emplacement réel sur la carte Europe Explorer.",
    "cta": "Trouver l’abbaye sur la carte",
    "storyTitle": "D’une cellule monastique à un centre culturel",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église abbatiale fut consacrée en 1072 et l’abbaye conserve une Bible monumentale copiée vers 1140.",
    "imageAlt": "Abbaye bénédictine de Michaelbeuern avec son église et ses bâtiments conventuels",
    "back": "Retour au guide de l’Autriche",
    "story": "Les origines de Michaelbeuern remontent au haut Moyen Âge : selon la tradition de l’abbaye, une cellule monastique existait ici vers 736, même si la date exacte de fondation demeure incertaine. Après l’interruption de la vie conventuelle pendant les invasions hongroises, la reconstruction commença en 977. Un moment majeur fut la consécration de la basilique romane le 18 juillet 1072, qui fit de l’abbaye un important centre spirituel du pays de Salzbourg. Au XIIe siècle, l’abbé Walther acquit un manuscrit exceptionnel, la Bible monumentale qui porte son nom, copiée vers 1140. Au fil des siècles, les moines assurèrent la pastorale des paroisses voisines, participèrent à l’enseignement et administrèrent les terres du monastère.",
    "relatedHeading": "Continuez à découvrir l’Europe",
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
    "locale": "it_AT",
    "country": "Austria",
    "title": "Abbazia di Michaelbeuern – tradizione benedettina nel Salisburghese | Europe Explorer",
    "description": "Scopri Michaelbeuern: chiesa romanica consacrata nel 1072, arte barocca, biblioteca storica e secoli di vita benedettina.",
    "kicker": "Quasi tredici secoli di vita monastica nel Flachgau salisburghese",
    "lead": "Tra le dolci colline del Flachgau salisburghese sorge l’abbazia di Michaelbeuern, uno dei più antichi monasteri benedettini d’Austria. La chiesa, l’arte barocca e la tradizione di istruzione e cura pastorale compongono un insieme di grande interesse.",
    "support": "Esplora l’abbazia a nord di Salisburgo nella sua posizione reale sulla mappa Europe Explorer.",
    "cta": "Trova l’abbazia sulla mappa",
    "storyTitle": "Da una cella monastica a un centro culturale",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa abbaziale fu consacrata nel 1072 e il monastero conserva una Bibbia monumentale manoscritta intorno al 1140.",
    "imageAlt": "Abbazia benedettina di Michaelbeuern con chiesa e complesso monastico",
    "back": "Torna alla guida dell’Austria",
    "story": "Le origini di Michaelbeuern risalgono all’alto Medioevo: secondo la tradizione dell’abbazia, intorno al 736 esisteva qui una cella monastica, anche se la data esatta di fondazione non è certa. Dopo l’interruzione della vita conventuale durante le guerre contro gli Ungari, la ricostruzione iniziò nel 977. Una tappa importante fu la consacrazione della basilica romanica il 18 luglio 1072, che rese l’abbazia un centro spirituale di rilievo nel territorio salisburghese. Nel XII secolo l’abate Walther acquisì un manoscritto eccezionale, la Bibbia monumentale che porta il suo nome, scritta intorno al 1140. Nei secoli successivi i monaci prestarono servizio pastorale nelle parrocchie vicine, si dedicarono all’istruzione e amministrarono i beni del monastero.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "distance": "circa",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    },
    "tag": "MAPPA DELLE SCOPERTE"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "title": "Benedictijner abdij Michaelbeuern – kloostertraditie in Salzburg | Europe Explorer",
    "description": "Ontdek Michaelbeuern: de romaanse kerk uit 1072, barokke kunst, de historische bibliotheek en eeuwen benedictijns kloosterleven.",
    "kicker": "Bijna dertien eeuwen kloosterleven in het Salzburger Flachgau",
    "lead": "Tussen de glooiende heuvels van het Salzburger Flachgau ligt de abdij Michaelbeuern, een van de oudste benedictijner kloosters van Oostenrijk. De kerk, barokke kunst en traditie van onderwijs en zielzorg vormen een bijzonder geheel.",
    "support": "Bekijk de abdij ten noorden van Salzburg op haar echte locatie op de Europe Explorer-kaart.",
    "cta": "Vind de abdij op de kaart",
    "storyTitle": "Van vroege monnikencel tot cultureel centrum",
    "factLabel": "Wist je dat?",
    "fact": "De abdijkerk werd in 1072 ingewijd en het klooster bewaart een reusachtig Bijbelhandschrift uit circa 1140.",
    "imageAlt": "Benedictijner abdij Michaelbeuern met kerk en kloostergebouwen",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "De oorsprong van Michaelbeuern ligt in de vroege middeleeuwen: volgens de kloostertraditie bestond hier rond 736 al een monnikencel, al is het precieze stichtingsjaar onzeker. Nadat het kloosterleven tijdens de Hongaarse oorlogen werd onderbroken, begon de heropbouw in 977. Een belangrijke mijlpaal was de wijding van de romaanse basiliek op 18 juli 1072; de abdij groeide uit tot een belangrijk geestelijk centrum in de regio Salzburg. In de twaalfde eeuw verwierf abt Walther een uitzonderlijk manuscript, de naar hem genoemde reusachtige Bijbel die rond 1140 werd geschreven. In latere eeuwen verzorgden de monniken omliggende parochies, droegen zij bij aan het onderwijs en beheerden zij het kloosterbezit.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "distance": "ca.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historische plek",
      "museum": "Museum",
      "other": "Te ontdekken plek"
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
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Benediktinerabtei Michaelbeuern</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'Church','name':'Benediktinerabtei Michaelbeuern','description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'address':{'@type':'PostalAddress','addressLocality':'Dorfbeuern','postalCode':'5152','addressCountry':'AT'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Benediktinerabtei Michaelbeuern',item:canonical}]}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Benediktinerabtei Michaelbeuern</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2936" height="1933" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
