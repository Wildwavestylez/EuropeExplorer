import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/basilika-sonntagberg'
const DESTINATION_ID = 'at-basilika-sonntagberg'
const CENTER = { lat: '47.996260', lon: '14.762620', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Wallfahrtsbasilika_zur_Hl._Dreifaltigkeit%2C_Luftbild.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wallfahrtsbasilika_zur_Hl._Dreifaltigkeit,_Luftbild.JPG',
  author: 'Arcomonte26',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en'
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
cs: {
locale:'cs_AT',country:'Rakousko',title:'Bazilika Sonntagberg – barokní poutní místo nad Mostviertelem | Europe Explorer',
description:'Objevte baziliku Sonntagberg v Dolním Rakousku: barokní stavbu Prandtauera a Munggenasta, fresky Daniela Grana i slavné poutní místo.',
kicker:'Barokní dominanta na hřebeni Mostviertelu',
lead:'Na vrcholu Sonntagbergu se nad zvlněnou krajinou Mostviertelu zvedá dvojice věží jedné z nejvýraznějších rakouských poutních bazilik. Její barokní interiér ukrývá monumentální fresky Daniela Grana i uctívaný obraz Nejsvětější Trojice.',
support:'Na mapě Europe Exploreru najdete baziliku na jejím skutečném místě vysoko nad okolní krajinou.',
cta:'Najít baziliku na mapě',storyTitle:'Poutní hora, kterou korunuje barokní mistrovské dílo',
story:'Poutní tradice na Sonntagbergu začala roku 1440, kdy opat Benedikt I. ze Seitenstettenu nechal na vrcholu postavit kapli. Rostoucí počet poutníků vedl roku 1490 ke vzniku pozdně gotického kostela. Dnešní monumentální bazilika se stavěla v letech 1706–1732: nejprve podle plánů Jakoba Prandtauera, poté pod vedením Josefa Munggenasta. Její výraznou siluetu tvoří dvě věže s cibulovými báněmi a průčelí obrácené do široké krajiny Mostviertelu. V letech 1738–1743 vyzdobil interiér freskami Daniel Gran, jeden z nejvýznamnějších malířů rakouského baroka. V hlavním oltáři je uctíván obraz Nejsvětější Trojice z roku 1614. V 18. století sem přicházely desetitisíce poutníků ročně a místo patřilo k nejvýznamnějším poutním centrům monarchie. Papež Pavel VI. povýšil kostel roku 1964 na baziliku minor. Sonntagberg tak spojuje duchovní tradici, velkorysou architekturu a daleké výhledy.',
factLabel:'Věděli jste?',fact:'V 18. století přicházelo na Sonntagberg podle historických údajů až 90 000 až 100 000 poutníků ročně.',
imageAlt:'Letecký pohled na barokní poutní baziliku Sonntagberg s dvojicí věží',
relatedHeading:'Pokračujte v objevování Evropy',relatedIntro:'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.',distance:'přibližně',
typeLabels:{city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},tag:'MAPA OBJEVŮ'
},
de: {
locale:'de_AT',country:'Österreich',title:'Basilika Sonntagberg – barocke Wallfahrtskirche im Mostviertel | Europe Explorer',
description:'Entdecken Sie die Basilika Sonntagberg: barocke Architektur von Prandtauer und Munggenast, Fresken von Daniel Gran und eine große Wallfahrtstradition.',
kicker:'Barockes Wahrzeichen auf dem Höhenzug des Mostviertels',
lead:'Auf dem Sonntagberg erhebt sich über der sanften Landschaft des Mostviertels eine der markantesten Wallfahrtskirchen Österreichs. Hinter den Doppeltürmen entfaltet sich ein barocker Innenraum mit Fresken von Daniel Gran und dem verehrten Gnadenbild der Heiligen Dreifaltigkeit.',
support:'Die Europe-Explorer-Karte führt Sie direkt zur Basilika auf ihrem aussichtsreichen Höhenzug.',
cta:'Basilika auf der Karte finden',storyTitle:'Ein Wallfahrtsberg und ein Meisterwerk des Barock',
story:'Die Wallfahrt auf den Sonntagberg begann 1440, als Abt Benedikt I. von Seitenstetten auf dem Höhenzug eine Kapelle errichten ließ. Der wachsende Zustrom führte 1490 zum Bau einer spätgotischen Kirche. Die heutige monumentale Basilika entstand zwischen 1706 und 1732: zunächst nach Plänen Jakob Prandtauers, später unter der Leitung von Josef Munggenast. Ihre weithin sichtbare Silhouette prägen zwei Türme mit Zwiebelhauben und eine repräsentative Westfassade. Von 1738 bis 1743 gestaltete Daniel Gran den Innenraum mit farbenprächtigen Fresken aus, die zu den bedeutenden Werken des österreichischen Barock zählen. Im Hochaltar wird das Gnadenbild der Heiligen Dreifaltigkeit verehrt, eine Kupfertafel aus dem Jahr 1614. Im 18. Jahrhundert zählte der Sonntagberg zu den meistbesuchten Wallfahrtsorten der Habsburgermonarchie; jährlich kamen Zehntausende Menschen. 1964 erhob Papst Paul VI. die Kirche zur Basilica minor. Bis heute verbindet der Ort religiöse Geschichte, eindrucksvolle Kunst und weite Ausblicke über das Mostviertel.',
factLabel:'Schon gewusst?',fact:'Im 18. Jahrhundert kamen historischen Angaben zufolge jährlich bis zu 90.000 bis 100.000 Wallfahrer auf den Sonntagberg.',
imageAlt:'Luftaufnahme der barocken Wallfahrtsbasilika Sonntagberg mit ihren zwei Türmen',
relatedHeading:'Europa weiter entdecken',relatedIntro:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.',distance:'ca.',
typeLabels:{city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Entdeckungsort'},tag:'ENTDECKUNGSKARTE'
},
en: {
locale:'en_AT',country:'Austria',title:'Sonntagberg Basilica – a Baroque pilgrimage landmark | Europe Explorer',
description:'Discover Sonntagberg Basilica in Lower Austria, its Baroque architecture, Daniel Gran’s frescoes and centuries-old pilgrimage tradition.',
kicker:'A Baroque landmark above the Mostviertel',
lead:'The twin towers of Sonntagberg Basilica rise above the rolling Mostviertel landscape, marking one of Austria’s best-known pilgrimage sites. Inside, Daniel Gran’s monumental frescoes and the revered image of the Holy Trinity reveal the richness of its Baroque heritage.',
support:'Explore the basilica in its hilltop setting with the Europe Explorer map.',
cta:'Find the basilica on the map',storyTitle:'A pilgrimage hill crowned by Baroque art',
story:'Pilgrimage to Sonntagberg began in 1440, when Abbot Benedikt I of Seitenstetten founded a chapel on the hill. Growing numbers of visitors led to a larger, Late Gothic church in 1490. The present basilica was built between 1706 and 1732, first to plans by Jakob Prandtauer and then under the direction of Josef Munggenast. Its commanding western façade is framed by two towers with onion domes, visible across the Mostviertel. Between 1738 and 1743, Daniel Gran created the colourful ceiling frescoes, a major achievement of Austrian Baroque painting. The high altar houses the venerated image of the Holy Trinity, painted on a copper panel in 1614. During the eighteenth century Sonntagberg became one of the Habsburg monarchy’s leading pilgrimage destinations, attracting tens of thousands of visitors each year. Pope Paul VI raised the church to the status of a minor basilica in 1964. Today, its artistic treasures, spiritual history and far-reaching views make the hilltop sanctuary a distinctive landmark of Lower Austria.',
factLabel:'Did you know?',fact:'Historical accounts record as many as 90,000 to 100,000 pilgrims visiting Sonntagberg in a year during the eighteenth century.',
imageAlt:'Aerial view of the Baroque pilgrimage Basilica Sonntagberg and its twin towers',
relatedHeading:'Keep exploring Europe',relatedIntro:'The eight nearest other destinations by straight-line distance, regardless of regional or national borders.',distance:'approx.',
typeLabels:{city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},tag:'DISCOVERY MAP'
},
es: {
locale:'es_AT',country:'Austria',title:'Basílica de Sonntagberg – santuario barroco del Mostviertel | Europe Explorer',
description:'Descubre la basílica de Sonntagberg, su arquitectura barroca, los frescos de Daniel Gran y una tradición de peregrinación centenaria.',
kicker:'Un emblema barroco sobre el paisaje del Mostviertel',
lead:'Las dos torres de la basílica de Sonntagberg se alzan sobre las colinas del Mostviertel y anuncian uno de los santuarios de peregrinación más conocidos de Austria. En su interior destacan los frescos monumentales de Daniel Gran y la venerada imagen de la Santísima Trinidad.',
support:'Localiza la basílica en lo alto de la colina con el mapa de Europe Explorer.',
cta:'Ver la basílica en el mapa',storyTitle:'Una colina de peregrinación coronada por el barroco',
story:'La peregrinación a Sonntagberg comenzó en 1440, cuando el abad Benedikt I de Seitenstetten mandó construir una capilla en la cima. La llegada creciente de fieles impulsó la construcción de una iglesia gótica tardía en 1490. La basílica actual se levantó entre 1706 y 1732: primero según los planos de Jakob Prandtauer y después bajo la dirección de Josef Munggenast. Su fachada occidental y sus dos torres con cúpulas bulbosas dominan el paisaje del Mostviertel. Entre 1738 y 1743, Daniel Gran decoró el interior con frescos de vivos colores, una obra destacada del barroco austríaco. El altar mayor conserva la venerada imagen de la Santísima Trinidad, pintada sobre cobre en 1614. En el siglo XVIII, Sonntagberg fue uno de los principales destinos de peregrinación de la monarquía de los Habsburgo y recibía a decenas de miles de personas cada año. En 1964, el papa Pablo VI elevó la iglesia a basílica menor. Hoy, el arte, la historia espiritual y las amplias vistas hacen de este santuario un lugar singular de Baja Austria.',
factLabel:'¿Sabías que…?',fact:'Según fuentes históricas, en el siglo XVIII llegaban a Sonntagberg entre 90.000 y 100.000 peregrinos al año.',
imageAlt:'Vista aérea de la basílica barroca de Sonntagberg y sus dos torres',
relatedHeading:'Sigue descubriendo Europa',relatedIntro:'Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.',distance:'aprox.',
typeLabels:{city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},tag:'MAPA DE DESCUBRIMIENTO'
},
fr: {
locale:'fr_AT',country:'Autriche',title:'Basilique de Sonntagberg – sanctuaire baroque du Mostviertel | Europe Explorer',
description:'Découvrez la basilique de Sonntagberg, son architecture baroque, les fresques de Daniel Gran et sa longue tradition de pèlerinage.',
kicker:'Un joyau baroque au-dessus du Mostviertel',
lead:'Les deux tours de la basilique de Sonntagberg dominent les collines du Mostviertel et signalent l’un des grands lieux de pèlerinage d’Autriche. À l’intérieur, les fresques monumentales de Daniel Gran et l’image vénérée de la Sainte Trinité témoignent de son héritage baroque.',
support:'La carte Europe Explorer vous conduit jusqu’à la basilique, sur son promontoire panoramique.',
cta:'Voir la basilique sur la carte',storyTitle:'Une colline de pèlerinage couronnée par le baroque',
story:'Le pèlerinage de Sonntagberg commença en 1440, lorsque l’abbé Benedikt Ier de Seitenstetten fit construire une chapelle au sommet. L’affluence croissante conduisit à l’édification d’une église gothique tardive en 1490. La basilique actuelle fut bâtie entre 1706 et 1732, d’abord selon les plans de Jakob Prandtauer, puis sous la direction de Josef Munggenast. Sa façade occidentale monumentale et ses deux tours coiffées de bulbes dominent le paysage du Mostviertel. De 1738 à 1743, Daniel Gran réalisa les fresques colorées qui comptent parmi les grandes œuvres du baroque autrichien. Le maître-autel abrite l’image vénérée de la Sainte Trinité, peinte sur une plaque de cuivre en 1614. Au XVIIIe siècle, Sonntagberg devint l’un des principaux lieux de pèlerinage de la monarchie des Habsbourg et accueillait chaque année des dizaines de milliers de fidèles. En 1964, le pape Paul VI éleva l’église au rang de basilique mineure. Aujourd’hui, son art, son histoire spirituelle et ses panoramas en font un site remarquable de Basse-Autriche.',
factLabel:'Le saviez-vous ?',fact:'Au XVIIIe siècle, les sources historiques évoquent jusqu’à 90 000 à 100 000 pèlerins par an à Sonntagberg.',
imageAlt:'Vue aérienne de la basilique baroque de Sonntagberg et de ses deux tours',
relatedHeading:'Continuez à explorer l’Europe',relatedIntro:'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.',distance:'env.',
typeLabels:{city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},tag:'CARTE DE DÉCOUVERTE'
},
it: {
locale:'it_AT',country:'Austria',title:'Basilica di Sonntagberg – santuario barocco nel Mostviertel | Europe Explorer',
description:'Scopri la basilica di Sonntagberg: architettura barocca, affreschi di Daniel Gran e una tradizione di pellegrinaggio secolare.',
kicker:'Un capolavoro barocco sopra il Mostviertel',
lead:'Le due torri della basilica di Sonntagberg dominano le colline del Mostviertel e annunciano uno dei più importanti luoghi di pellegrinaggio austriaci. All’interno, gli affreschi monumentali di Daniel Gran e l’immagine venerata della Santissima Trinità raccontano la ricchezza del suo patrimonio barocco.',
support:'La mappa di Europe Explorer ti porta alla basilica, sulla sua altura panoramica.',
cta:'Trova la basilica sulla mappa',storyTitle:'Una collina di pellegrinaggio coronata dal Barocco',
story:'Il pellegrinaggio a Sonntagberg iniziò nel 1440, quando l’abate Benedikt I di Seitenstetten fece costruire una cappella sulla sommità. L’aumento dei fedeli portò alla realizzazione di una chiesa tardogotica nel 1490. L’attuale basilica monumentale fu costruita tra il 1706 e il 1732, dapprima secondo i progetti di Jakob Prandtauer e poi sotto la direzione di Josef Munggenast. La facciata occidentale e le due torri con cupole a cipolla dominano il paesaggio del Mostviertel. Tra il 1738 e il 1743 Daniel Gran decorò l’interno con affreschi vivaci, tra i capolavori del Barocco austriaco. L’altare maggiore custodisce l’immagine venerata della Santissima Trinità, dipinta su una lastra di rame nel 1614. Nel Settecento Sonntagberg divenne uno dei principali centri di pellegrinaggio della monarchia asburgica, con decine di migliaia di visitatori ogni anno. Nel 1964 papa Paolo VI elevò la chiesa a basilica minore. Ancora oggi arte, spiritualità e ampi panorami rendono questo santuario un luogo speciale della Bassa Austria.',
factLabel:'Lo sapevi?',fact:'Nel Settecento, secondo le fonti storiche, Sonntagberg accoglieva fino a 90.000–100.000 pellegrini all’anno.',
imageAlt:'Veduta aerea della basilica barocca di Sonntagberg con le sue due torri',
relatedHeading:'Continua a esplorare l’Europa',relatedIntro:'Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.',distance:'circa',
typeLabels:{city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},tag:'MAPPA DELLE SCOPERTE'
},
nl: {
locale:'nl_AT',country:'Oostenrijk',title:'Basiliek Sonntagberg – barokke bedevaartskerk in het Mostviertel | Europe Explorer',
description:'Ontdek de basiliek van Sonntagberg: barokke architectuur, fresco’s van Daniel Gran en een eeuwenoude bedevaartstraditie.',
kicker:'Barok herkenningspunt boven het Mostviertel',
lead:'De twee torens van de basiliek van Sonntagberg steken boven het glooiende Mostviertel uit. Ze markeren een van Oostenrijks bekendste bedevaartsoorden. Binnen vertellen de monumentale fresco’s van Daniel Gran en het vereerde beeld van de Heilige Drie-eenheid het verhaal van haar barokke erfgoed.',
support:'Met de kaart van Europe Explorer vind je de basiliek op haar panoramische heuveltop.',
cta:'Bekijk de basiliek op de kaart',storyTitle:'Een bedevaartberg bekroond met barokke kunst',
story:'De bedevaart naar Sonntagberg begon in 1440, toen abt Benedikt I van Seitenstetten op de heuvel een kapel liet bouwen. Door de groeiende toestroom van pelgrims verrees er in 1490 een laatgotische kerk. De huidige monumentale basiliek werd tussen 1706 en 1732 gebouwd: eerst volgens de plannen van Jakob Prandtauer en later onder leiding van Josef Munggenast. De markante westgevel en de twee torens met uivormige koepels beheersen het landschap van het Mostviertel. Tussen 1738 en 1743 voorzag Daniel Gran het interieur van kleurrijke fresco’s, een hoogtepunt van de Oostenrijkse barokschilderkunst. Op het hoofdaltaar wordt het beeld van de Heilige Drie-eenheid vereerd, geschilderd op een koperen plaat in 1614. In de achttiende eeuw groeide Sonntagberg uit tot een van de belangrijkste bedevaartsoorden van de Habsburgse monarchie, met jaarlijks tienduizenden bezoekers. In 1964 verhief paus Paulus VI de kerk tot basilica minor. Vandaag maken de kunst, de religieuze geschiedenis en het weidse uitzicht deze plek tot een bijzonder monument van Neder-Oostenrijk.',
factLabel:'Wist je dat?',fact:'Historische bronnen vermelden dat Sonntagberg in de achttiende eeuw jaarlijks tot 90.000 à 100.000 pelgrims ontving.',
imageAlt:'Luchtfoto van de barokke bedevaartbasiliek Sonntagberg met twee torens',
relatedHeading:'Ontdek verder in Europa',relatedIntro:'De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.',distance:'ca.',
typeLabels:{city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historische plek',museum:'Museum',other:'Te ontdekken plek'},tag:'ONTDEKKINGSKAART'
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
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><span aria-current="page">Basilika Sonntagberg</span></nav>'
 const jsonLd=[
  {'@context':'https://schema.org','@type':'Church','name':'Basilika Sonntagberg','description':t.description,'url':canonical,'image':PHOTO.src,'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)},'address':{'@type':'PostalAddress','addressLocality':'Sonntagberg','postalCode':'3332','addressCountry':'AT'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:'Basilika Sonntagberg',item:canonical}]}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Basilika Sonntagberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2936" height="1933" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
