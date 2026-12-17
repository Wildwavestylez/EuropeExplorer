import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/untersberg'
const DESTINATION_ID = 'at-untersberg'
const CENTER = { lat: '47.700000', lon: '13.000000', zoom: '12.5' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/salzburg'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Untersberg.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Untersberg.jpg',
  author: 'A. Huber',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  width: 4256,
  height: 2832
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
cs: {
locale:'cs_AT',country:'Rakousko',title:'Untersberg – horský masiv, kras a legendy u Salcburku | Europe Explorer',
description:'Poznejte Untersberg na hranici Rakouska a Německa: vápencovou náhorní plošinu, krasové jeskyně, horské vrcholy, výhledy na Salcburk a příběhy opředené legendami.',
kicker:'Vápencový svět jeskyní, horských panoramat a dávných pověstí',
lead:'Na jižním obzoru Salcburku se zvedá Untersberg – mohutný horský masiv, který překračuje rakousko-německou hranici. Jeho skalní stěny, rozsáhlá krasová plošina a podzemní labyrint vytvářejí krajinu, v níž se skutečná geologie po staletí prolíná s legendami.',
support:'Mapu Europe Exploreru využijte k objevování horského masivu, přístupových míst a zajímavostí v okolní krajině.',
cta:'Prozkoumat na mapě',storyTitle:'Hora, která skrývá podzemní svět i příběhy císařů',
imageAlt:'Vápencový masiv Untersberg vystupující nad krajinou jižně od Salcburku',
factLabel:'Věděli jste?',fact:'Untersberg má rozlohu přibližně 70 km²; asi třetina leží v Rakousku a dvě třetiny v Bavorsku.',
story:"Untersberg je nejsevernějším masivem Berchtesgadenských Alp a jeho nejvyšší bod, Berchtesgadener Hochthron, dosahuje 1 972 metrů. Horský blok tvořený převážně vápencem má výraznou náhorní plošinu, strmé skalní stěny a hluboké údolní zářezy. Rozpustné horniny a pukliny vytvořily rozsáhlý krasový systém s více než čtyřmi stovkami známých jeskyní. Některé z nich jsou přístupné jen speleologům; Schellenberger Eishöhle patří mezi výjimečné ledové jeskyně a Riesending je mimořádně hlubokým podzemním systémem. Neprostupné dutiny a mlžné vrcholy živily pověsti o císaři Fridrichovi Barbarossovi či Karlu Velikém, kteří mají podle legendy v hoře čekat na svůj návrat. Untersberg je zároveň přírodní chráněnou oblastí, zdrojem vody pro Salcburk i místem tradiční těžby proslulého mramoru. Lanovka z Grödig/St. Leonhard zpřístupňuje vyhlídkové výšiny, odkud se otevírá široké panorama Alp a salcburské kotliny."
},
de: {
locale:'de_AT',country:'Österreich',title:'Untersberg – Kalkmassiv, Karst und Sagen bei Salzburg | Europe Explorer',
description:'Entdecken Sie den Untersberg an der Grenze zwischen Österreich und Deutschland: Kalkhochfläche, Karsthöhlen, Gipfel, Ausblicke auf Salzburg und sagenumwobene Landschaft.',
kicker:'Eine Kalkwelt aus Höhlen, Bergpanoramen und alten Sagen',
lead:'Am südlichen Horizont Salzburgs erhebt sich der Untersberg – ein mächtiges Gebirgsmassiv, das die österreichisch-deutsche Grenze überschreitet. Steile Felswände, ein ausgedehntes Karstplateau und eine verborgene Unterwelt verbinden hier Geologie und jahrhundertealte Legenden.',
support:'Entdecken Sie das Gebirgsmassiv, seine Zugänge und die umliegende Landschaft auf der Europe-Explorer-Karte.',
cta:'Auf der Karte entdecken',storyTitle:'Ein Berg mit verborgener Unterwelt und sagenhaften Geschichten',
imageAlt:'Das Kalkmassiv des Untersbergs erhebt sich über der Landschaft südlich von Salzburg',
factLabel:'Schon gewusst?',fact:'Der Untersberg umfasst rund 70 km²: etwa ein Drittel liegt in Österreich, zwei Drittel in Bayern.',
story:"Der Untersberg ist das nördlichste Massiv der Berchtesgadener Alpen. Sein höchster Punkt, der Berchtesgadener Hochthron, erreicht 1.972 Meter. Der überwiegend aus Kalk aufgebaute Gebirgsstock besitzt ein markantes Hochplateau, steile Felswände und tief eingeschnittene Täler. Durch die löslichen Gesteine und Klüfte entstand ein weit verzweigtes Karstsystem mit mehr als 400 bekannten Höhlen. Viele sind nur für erfahrene Höhlenforscher zugänglich; die Schellenberger Eishöhle zählt zu den besonderen Schauhöhlen, während die Riesending-Schachthöhle zu den extrem tiefen unterirdischen Systemen gehört. Dunkle Höhlen und geheimnisvolle Gipfel inspirierten Sagen, nach denen Kaiser Karl der Große oder Friedrich Barbarossa im Berg ruhen und auf ihre Wiederkehr warten. Zugleich ist der Untersberg ein geschützter Naturraum, ein bedeutendes Trinkwasserreservoir für Salzburg und seit Jahrhunderten bekannt für seinen Marmor. Die Seilbahn ab Grödig/St. Leonhard führt auf aussichtsreiche Höhen, von denen sich ein weiter Blick über die Alpen und das Salzburger Becken öffnet."
},
en: {
locale:'en_AT',country:'Austria',title:'Untersberg – limestone massif, karst and legends near Salzburg | Europe Explorer',
description:'Explore Untersberg on the Austria–Germany border: a limestone plateau, karst caves, mountain summits, views over Salzburg and a landscape rich in legends.',
kicker:'A limestone world of caves, mountain views and old legends',
lead:'Rising on Salzburg’s southern horizon, Untersberg is a striking mountain massif that crosses the Austrian–German border. Its sheer rock faces, broad karst plateau and hidden underground labyrinth create a landscape where geology and centuries of folklore meet.',
support:'Use the Europe Explorer map to discover the massif, access points and places of interest in the surrounding landscape.',
cta:'Explore on the map',storyTitle:'A mountain of hidden caves and legendary tales',
imageAlt:'The limestone massif of Untersberg rising above the landscape south of Salzburg',
factLabel:'Did you know?',fact:'Untersberg covers about 70 square kilometres, with roughly one third in Austria and two thirds in Bavaria.',
story:"Untersberg is the northernmost massif of the Berchtesgaden Alps, reaching 1,972 metres at its highest point, the Berchtesgadener Hochthron. Built mainly of limestone, it has a distinctive summit plateau, steep cliffs and deeply cut valleys. Water working through fissures and soluble rock has created an extensive karst system with more than 400 known caves. Many remain accessible only to experienced cavers; the Schellenberg Ice Cave is a remarkable show cave, while the Riesending shaft cave forms an exceptionally deep underground system. Its hidden passages and misty peaks inspired legends of emperors such as Charlemagne or Frederick Barbarossa sleeping inside the mountain until the time of their return. Untersberg is also a protected natural landscape, an important source of drinking water for Salzburg and a historic source of famous local marble. The cable car from Grödig/St. Leonhard reaches scenic heights where broad views open across the Alps and the Salzburg basin."
},
es: {
locale:'es_AT',country:'Austria',title:'Untersberg – macizo calcáreo, karst y leyendas cerca de Salzburgo | Europe Explorer',
description:'Descubre Untersberg, en la frontera entre Austria y Alemania: una meseta calcárea, cuevas kársticas, cumbres, vistas de Salzburgo y paisajes llenos de leyendas.',
kicker:'Un mundo de caliza, cuevas, panoramas y antiguas leyendas',
lead:'En el horizonte meridional de Salzburgo se alza Untersberg, un imponente macizo montañoso que atraviesa la frontera austroalemana. Sus paredes rocosas, la extensa meseta kárstica y el laberinto subterráneo forman un paisaje donde la geología se mezcla con siglos de leyendas.',
support:'Explora el macizo, sus accesos y los lugares de interés del paisaje circundante en el mapa de Europe Explorer.',
cta:'Explorar en el mapa',storyTitle:'Una montaña de cuevas ocultas y relatos legendarios',
imageAlt:'El macizo calcáreo de Untersberg se eleva sobre el paisaje al sur de Salzburgo',
factLabel:'¿Sabías que…?',fact:'Untersberg ocupa unos 70 km²: aproximadamente un tercio está en Austria y dos tercios en Baviera.',
story:"Untersberg es el macizo más septentrional de los Alpes de Berchtesgaden y alcanza los 1.972 metros en su cumbre más alta, el Berchtesgadener Hochthron. Formado principalmente por caliza, presenta una meseta característica, paredes escarpadas y valles profundamente encajados. La disolución de la roca y sus fracturas han creado un extenso sistema kárstico con más de 400 cuevas conocidas. Muchas solo son accesibles para espeleólogos experimentados; la cueva de hielo de Schellenberg es una singular cavidad visitable, mientras que Riesending constituye un sistema subterráneo de gran profundidad. Sus galerías ocultas y cumbres envueltas en niebla inspiraron leyendas sobre emperadores como Carlomagno o Federico Barbarroja, que dormirían en el interior de la montaña esperando regresar. Untersberg es también un espacio natural protegido, una importante reserva de agua potable para Salzburgo y una fuente histórica de mármol local. El teleférico desde Grödig/St. Leonhard permite alcanzar miradores con amplias vistas de los Alpes y la cuenca salzburguesa."
},
fr: {
locale:'fr_AT',country:'Autriche',title:'Untersberg – massif calcaire, karst et légendes près de Salzbourg | Europe Explorer',
description:'Découvrez l’Untersberg, à la frontière austro-allemande : plateau calcaire, grottes karstiques, sommets, vues sur Salzbourg et paysages légendaires.',
kicker:'Un monde calcaire de grottes, de panoramas et de légendes',
lead:'À l’horizon sud de Salzbourg se dresse l’Untersberg, un puissant massif montagneux qui franchit la frontière entre l’Autriche et l’Allemagne. Ses parois abruptes, son vaste plateau karstique et son labyrinthe souterrain composent un paysage où la géologie rencontre des siècles de légendes.',
support:'Explorez le massif, ses accès et les sites remarquables des environs sur la carte Europe Explorer.',
cta:'Explorer sur la carte',storyTitle:'Une montagne aux cavités secrètes et aux récits légendaires',
imageAlt:'Le massif calcaire de l’Untersberg domine le paysage au sud de Salzbourg',
factLabel:'Le saviez-vous ?',fact:'L’Untersberg couvre environ 70 km² : un tiers en Autriche et deux tiers en Bavière.',
story:"L’Untersberg est le massif le plus septentrional des Alpes de Berchtesgaden. Son point culminant, le Berchtesgadener Hochthron, atteint 1 972 mètres. Principalement constitué de calcaire, il présente un vaste plateau sommital, des falaises abruptes et des vallées profondément entaillées. L’eau et les fissures de la roche soluble ont façonné un système karstique étendu comptant plus de 400 grottes connues. Beaucoup ne sont accessibles qu’aux spéléologues expérimentés ; la grotte de glace de Schellenberg est une cavité remarquable ouverte aux visiteurs, tandis que Riesending forme un réseau souterrain d’une profondeur exceptionnelle. Les galeries cachées et les sommets enveloppés de brume ont nourri des légendes où Charlemagne ou Frédéric Barberousse dormiraient dans la montagne en attendant leur retour. L’Untersberg est aussi un espace naturel protégé, une ressource majeure en eau potable pour Salzbourg et une source historique de marbre réputé. Le téléphérique de Grödig/St. Leonhard mène à des belvédères offrant une large vue sur les Alpes et le bassin salzbourgeois."
},
it: {
locale:'it_AT',country:'Austria',title:'Untersberg – massiccio calcareo, carsismo e leggende vicino a Salisburgo | Europe Explorer',
description:'Scopri l’Untersberg al confine tra Austria e Germania: altopiano calcareo, grotte carsiche, cime, panorami su Salisburgo e paesaggi ricchi di leggende.',
kicker:'Un mondo di calcare, grotte, panorami e antiche leggende',
lead:'Sull’orizzonte meridionale di Salisburgo si innalza l’Untersberg, un imponente massiccio montuoso che attraversa il confine austro-tedesco. Pareti rocciose, un vasto altopiano carsico e un labirinto sotterraneo creano un paesaggio dove la geologia incontra secoli di leggende.',
support:'Esplora il massiccio, i suoi accessi e i luoghi d’interesse del paesaggio circostante sulla mappa Europe Explorer.',
cta:'Esplora sulla mappa',storyTitle:'Una montagna di grotte nascoste e racconti leggendari',
imageAlt:'Il massiccio calcareo dell’Untersberg domina il paesaggio a sud di Salisburgo',
factLabel:'Lo sapevi?',fact:'L’Untersberg si estende per circa 70 km²: un terzo in Austria e due terzi in Baviera.',
story:"L’Untersberg è il massiccio più settentrionale delle Alpi di Berchtesgaden e raggiunge i 1.972 metri nel punto più alto, il Berchtesgadener Hochthron. Costituito in gran parte da calcare, presenta un caratteristico altopiano sommitale, pareti ripide e valli profondamente incise. L’acqua e le fratture nella roccia solubile hanno creato un vasto sistema carsico con oltre 400 grotte conosciute. Molte sono accessibili solo a speleologi esperti; la grotta di ghiaccio di Schellenberg è una cavità visitabile straordinaria, mentre Riesending costituisce un sistema sotterraneo di profondità eccezionale. I passaggi nascosti e le cime avvolte nella nebbia hanno ispirato leggende secondo cui Carlo Magno o Federico Barbarossa dormirebbero nella montagna in attesa di tornare. L’Untersberg è anche un’area naturale protetta, un’importante riserva di acqua potabile per Salisburgo e una storica fonte del celebre marmo locale. La funivia da Grödig/St. Leonhard raggiunge punti panoramici da cui si apre una vista ampia sulle Alpi e sulla conca salisburghese."
},
nl: {
locale:'nl_AT',country:'Oostenrijk',title:'Untersberg – kalkmassief, karst en legendes bij Salzburg | Europe Explorer',
description:'Ontdek de Untersberg op de grens van Oostenrijk en Duitsland: een kalksteenplateau, karstgrotten, bergtoppen, uitzicht op Salzburg en een landschap vol sagen.',
kicker:'Een kalkwereld van grotten, bergpanorama’s en oude sagen',
lead:'Aan de zuidelijke horizon van Salzburg rijst de Untersberg op, een indrukwekkend bergmassief dat de Oostenrijks-Duitse grens overschrijdt. Steile rotswanden, een uitgestrekt karstplateau en een verborgen ondergronds labyrint vormen een landschap waar geologie en eeuwenoude legendes samenkomen.',
support:'Ontdek het bergmassief, de toegangen en bezienswaardigheden in het omliggende landschap op de Europe Explorer-kaart.',
cta:'Ontdek op de kaart',storyTitle:'Een berg vol verborgen grotten en legendarische verhalen',
imageAlt:'Het kalkmassief van de Untersberg boven het landschap ten zuiden van Salzburg',
factLabel:'Wist je dat?',fact:'De Untersberg beslaat ongeveer 70 km²: een derde ligt in Oostenrijk en twee derde in Beieren.',
story:"De Untersberg is het noordelijkste massief van de Berchtesgadener Alpen en bereikt 1.972 meter bij de hoogste top, de Berchtesgadener Hochthron. Het grotendeels uit kalksteen opgebouwde gebergte heeft een markant hoogplateau, steile rotswanden en diep uitgesneden dalen. Oplossing van het gesteente en spleten hebben een uitgebreid karstsysteem met meer dan 400 bekende grotten gevormd. Veel grotten zijn alleen toegankelijk voor ervaren speleologen; de Schellenberger ijsgrot is een bijzondere bezoekersgrot, terwijl Riesending een uitzonderlijk diep ondergronds systeem vormt. De verborgen gangen en mistige toppen voedden sagen waarin keizers als Karel de Grote of Frederik Barbarossa in de berg zouden slapen tot hun terugkeer. De Untersberg is ook een beschermd natuurgebied, een belangrijke drinkwaterbron voor Salzburg en een historische vindplaats van het beroemde lokale marmer. De kabelbaan vanuit Grödig/St. Leonhard brengt bezoekers naar uitzichtpunten met panorama’s over de Alpen en het Salzburgse bekken."
}
}
function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({ view:'map', country:'AT', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(lang==='cs'?'Salcbursko':lang==='de'?'Salzburg':lang==='en'?'Salzburg':lang==='es'?'Salzburgo':lang==='fr'?'Salzbourg':lang==='it'?'Salisburgo':'Salzburg')+'</a><span aria-hidden="true">›</span><span aria-current="page">Untersberg</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'Place', name:'Untersberg', description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:47.7,longitude:13.0}, containedInPlace:[{'@type':'MountainRange',name:'Berchtesgaden Alps'},{'@type':'AdministrativeArea',name:'Salzburg, Austria'},{'@type':'AdministrativeArea',name:'Bavaria, Germany'}] },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:lang==='cs'?'Salcbursko':lang==='de'?'Salzburg':lang==='en'?'Salzburg':lang==='es'?'Salzburgo':lang==='fr'?'Salzbourg':lang==='it'?'Salisburgo':'Salzburg',item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Untersberg',item:canonical}] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related p{color:#aab8c2;line-height:1.7;max-width:760px}.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Untersberg – horský masiv a krasová krajina</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.country)} · ${escapeHtml(lang==='cs'?'Salcbursko':lang==='de'?'Salzburg':lang==='en'?'Salzburg':lang==='es'?'Salzburgo':lang==='fr'?'Salzbourg':lang==='it'?'Salisburgo':'Salzburg')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
