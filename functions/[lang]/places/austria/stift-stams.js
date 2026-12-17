import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }

// Standalone abbey landmark: intentionally independent of a small-town parent page.
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/stift-stams'
const DESTINATION_ID = 'at-stift-stams'
const CENTER = { lat: '47.2767', lon: '10.9907', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stift_Stams_6370.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stift_Stams_6370.jpg',
  author: 'Pelz',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "name": "Stift Stams – cisterciácký klášter",
    "country": "Rakousko",
    "locale": "cs_AT",
    "title": "Stift Stams – barokní klášter a knížecí krypta v Tyrolsku | Europe Explorer",
    "description": "Poznejte cisterciácký Stift Stams v Tyrolsku: klášter založený roku 1273, barokní baziliku, slavný Strom života a knížecí kryptu.",
    "kicker": "Tyrolské duchovní a umělecké dědictví v údolí Innu",
    "lead": "V širokém údolí Innu stojí Stift Stams, cisterciácké opatství založené jako pohřebiště tyrolských vládců, jehož středověké kořeny dnes obklopuje nádherná barokní výzdoba.",
    "support": "Prohlédněte si klášterní areál a jeho polohu v tyrolské krajině na mapě Europe Exploreru.",
    "cta": "Prozkoumat Stift Stams na mapě",
    "storyTitle": "Klášter, který uchovává paměť Tyrolska",
    "factLabel": "Věděli jste?",
    "fact": "Stiftskirche byla vysvěcena roku 1284; v roce 1984 získala titul basilica minor.",
    "imageAlt": "Cisterciácký klášter Stift Stams s barokními věžemi a tyrolskými horami",
    "tag": "MAPA OBJEVŮ",
    "story": "Stift Stams založil roku 1273 tyrolský hrabě Meinhard II. s manželkou Alžbětou Bavorskou. Cisterciácké opatství mělo sloužit jako rodové pohřebiště tyrolských vládců a zároveň jako duchovní centrum údolí Innu. První mniši přišli z kláštera Kaisheim a nová bazilika byla vysvěcena 5. listopadu 1284. Její románská stavba se v 18. století proměnila v působivý barokní interiér: fresky vytvořil Johann Georg Wolcker, štukovou výzdobu Franz Xaver Feuchtmayer a dvorní architekt Georg Anton Gumpp řídil přestavbu. Pozornost přitahuje raně barokní Strom života, oltář s desítkami postav, i knížecí krypta spojená s dějinami Tyrolska. Po požáru roku 1593 přišlo období obnovy a rozsáhlých staveb mezi lety 1650 a 1750. Klášter byl v 19. století zrušen, roku 1816 obnoven, nacisty v roce 1939 znovu rozpuštěn a mnišský život se vrátil po válce. Stams tak spojuje umělecké vrstvy staletí s živou cisterciáckou tradicí.",
    "distance": "přibližně",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "",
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
    "name": "Stift Stams",
    "country": "Österreich",
    "locale": "de_AT",
    "title": "Stift Stams – Barockkloster und Fürstengruft in Tirol | Europe Explorer",
    "description": "Entdecken Sie Stift Stams in Tirol: die 1273 gegründete Zisterzienserabtei, die barocke Basilika, den Lebensbaumaltar und die Fürstengruft.",
    "kicker": "Tirols geistiges und künstlerisches Erbe im Inntal",
    "lead": "Im weiten Inntal liegt Stift Stams, eine Zisterzienserabtei als Grablege der Tiroler Landesfürsten, deren mittelalterliche Wurzeln heute von prachtvoller Barockkunst umgeben sind.",
    "support": "Entdecken Sie die Klosteranlage und ihre Lage in der Tiroler Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Stift Stams auf der Karte entdecken",
    "storyTitle": "Ein Kloster bewahrt Tirols Geschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stiftskirche wurde 1284 geweiht und erhielt 1984 den Rang einer Basilica minor.",
    "imageAlt": "Zisterzienserstift Stams mit barocken Türmen vor der Tiroler Berglandschaft",
    "tag": "ENTDECKERKARTE",
    "story": "Stift Stams wurde 1273 vom Tiroler Grafen Meinhard II. und seiner Gemahlin Elisabeth von Bayern gegründet. Die Zisterzienserabtei sollte als Grablege der Tiroler Landesfürsten dienen und zugleich ein geistliches Zentrum im Inntal bilden. Die ersten Mönche kamen aus dem Kloster Kaisheim; die neue Stiftskirche wurde am 5. November 1284 geweiht. Ihr romanischer Bau erhielt im 18. Jahrhundert eine eindrucksvolle barocke Ausstattung: Die Fresken schuf Johann Georg Wolcker, den Stuck Franz Xaver Feuchtmayer, und Hofbaumeister Georg Anton Gumpp leitete die Umgestaltung. Besonders berühmt ist der frühbarocke Lebensbaumaltar mit zahlreichen Figuren sowie die Fürstengruft, die eng mit Tirols Herrschergeschichte verbunden ist. Nach einem Großbrand 1593 begann eine lange Phase des Wiederaufbaus, geprägt von reger Bautätigkeit zwischen 1650 und 1750. Im 19. Jahrhundert wurde das Kloster aufgehoben, 1816 wiederhergestellt und 1939 von den Nationalsozialisten erneut aufgelöst. Nach dem Krieg kehrte das monastische Leben zurück. Stams vereint damit Kunst aus mehreren Jahrhunderten und eine bis heute lebendige Zisterziensertradition.",
    "distance": "ca.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "",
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
    "name": "Stams Abbey",
    "country": "Austria",
    "locale": "en_AT",
    "title": "Stams Abbey – Baroque monastery and princely crypt in Tyrol | Europe Explorer",
    "description": "Discover Stams Abbey in Tyrol, founded in 1273: its Baroque basilica, celebrated Tree of Life altar and historic princely crypt.",
    "kicker": "Tyrol’s spiritual and artistic heritage in the Inn Valley",
    "lead": "In the broad Inn Valley stands Stams, a Cistercian abbey founded as the burial place of Tyrol’s rulers, where medieval origins meet splendid Baroque artistry.",
    "support": "Explore the abbey complex and its setting in the Tyrolean landscape on the Europe Explorer map.",
    "cta": "Explore Stams Abbey on the map",
    "storyTitle": "An abbey preserving Tyrol’s memory",
    "factLabel": "Did you know?",
    "fact": "The abbey church was consecrated in 1284 and elevated to a minor basilica in 1984.",
    "imageAlt": "Stams Cistercian Abbey with its Baroque towers and Tyrolean mountain backdrop",
    "tag": "DISCOVERY MAP",
    "story": "Stams Abbey was founded in 1273 by Count Meinhard II of Tyrol and his wife Elisabeth of Bavaria. The Cistercian house was intended as the burial place of Tyrol’s ruling family and as a spiritual centre in the Inn Valley. Its first monks came from Kaisheim Abbey, and the new church was consecrated on 5 November 1284. The Romanesque building gained a magnificent Baroque interior in the eighteenth century: Johann Georg Wolcker painted the frescoes, Franz Xaver Feuchtmayer created the stucco, and court architect Georg Anton Gumpp guided the transformation. Visitors are drawn to the early Baroque Tree of Life altar, filled with sculpted figures, and the princely crypt tied to Tyrol’s dynastic history. A devastating fire in 1593 led to rebuilding, followed by major works between 1650 and 1750. The abbey was dissolved in the nineteenth century and restored in 1816, only to be suppressed again by the Nazis in 1939. Monastic life returned after the Second World War. Today Stams brings together centuries of sacred art, regional history and a living Cistercian community.",
    "distance": "approx.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "",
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
    "name": "Abadía de Stams",
    "country": "Austria",
    "locale": "es_AT",
    "title": "Abadía de Stams – monasterio barroco y cripta principesca en Tirol | Europe Explorer",
    "description": "Descubre la abadía cisterciense de Stams, fundada en 1273, con su basílica barroca, el altar del Árbol de la Vida y la cripta principesca.",
    "kicker": "Patrimonio espiritual y artístico del Tirol en el valle del Inn",
    "lead": "En el amplio valle del Inn se alza Stams, una abadía cisterciense concebida como sepultura de los gobernantes tiroleses, donde los orígenes medievales conviven con el esplendor barroco.",
    "support": "Explora el conjunto monástico y su paisaje tirolés en el mapa de Europe Explorer.",
    "cta": "Explorar la abadía de Stams en el mapa",
    "storyTitle": "Un monasterio que conserva la memoria del Tirol",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia abacial fue consagrada en 1284 y elevada a basílica menor en 1984.",
    "imageAlt": "Abadía cisterciense de Stams con torres barrocas ante las montañas del Tirol",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "La abadía de Stams fue fundada en 1273 por el conde tirolés Meinhard II y su esposa Isabel de Baviera. El monasterio cisterciense debía servir como sepultura de los gobernantes del Tirol y como centro espiritual del valle del Inn. Los primeros monjes llegaron desde la abadía de Kaisheim y la nueva iglesia fue consagrada el 5 de noviembre de 1284. Su estructura románica recibió en el siglo XVIII un magnífico interior barroco: Johann Georg Wolcker pintó los frescos, Franz Xaver Feuchtmayer realizó los estucos y el arquitecto de corte Georg Anton Gumpp dirigió la transformación. Destacan el altar barroco temprano del Árbol de la Vida, con numerosas figuras, y la cripta principesca vinculada a la historia dinástica tirolesa. Un gran incendio en 1593 obligó a reconstruir el conjunto, seguido de importantes obras entre 1650 y 1750. El monasterio fue suprimido en el siglo XIX y restaurado en 1816, pero los nazis lo disolvieron de nuevo en 1939. La vida monástica regresó después de la guerra. Stams reúne hoy arte sacro de varios siglos, memoria regional y una comunidad cisterciense viva.",
    "distance": "aprox.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "",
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
    "name": "Abbaye de Stams",
    "country": "Autriche",
    "locale": "fr_AT",
    "title": "Abbaye de Stams – monastère baroque et crypte princière au Tyrol | Europe Explorer",
    "description": "Découvrez l’abbaye cistercienne de Stams, fondée en 1273 : basilique baroque, autel de l’Arbre de Vie et crypte princière.",
    "kicker": "Le patrimoine spirituel et artistique du Tyrol dans la vallée de l’Inn",
    "lead": "Dans la vaste vallée de l’Inn se dresse Stams, une abbaye cistercienne destinée à accueillir les sépultures des souverains du Tyrol, où les origines médiévales rencontrent l’art baroque.",
    "support": "Explorez l’ensemble monastique et son cadre tyrolien sur la carte Europe Explorer.",
    "cta": "Explorer l’abbaye de Stams sur la carte",
    "storyTitle": "Une abbaye gardienne de la mémoire du Tyrol",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église abbatiale fut consacrée en 1284 et élevée au rang de basilique mineure en 1984.",
    "imageAlt": "Abbaye cistercienne de Stams et ses tours baroques au pied des montagnes tyroliennes",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "L’abbaye de Stams fut fondée en 1273 par le comte tyrolien Meinhard II et son épouse Élisabeth de Bavière. La maison cistercienne devait devenir la sépulture des princes du Tyrol et un centre spirituel de la vallée de l’Inn. Les premiers moines arrivèrent de l’abbaye de Kaisheim et la nouvelle église fut consacrée le 5 novembre 1284. Son édifice roman reçut au XVIIIe siècle un somptueux décor baroque : Johann Georg Wolcker réalisa les fresques, Franz Xaver Feuchtmayer les stucs et l’architecte de cour Georg Anton Gumpp dirigea la transformation. L’autel baroque précoce de l’Arbre de Vie, peuplé de figures sculptées, et la crypte princière liée à l’histoire dynastique du Tyrol attirent particulièrement l’attention. Un incendie majeur en 1593 imposa la reconstruction, suivie de travaux importants entre 1650 et 1750. L’abbaye fut supprimée au XIXe siècle, rétablie en 1816 puis de nouveau dissoute par les nazis en 1939. La vie monastique reprit après la guerre. Stams associe aujourd’hui plusieurs siècles d’art sacré, l’histoire régionale et une communauté cistercienne toujours vivante.",
    "distance": "env.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "",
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
    "name": "Abbazia di Stams",
    "country": "Austria",
    "locale": "it_AT",
    "title": "Abbazia di Stams – monastero barocco e cripta principesca in Tirolo | Europe Explorer",
    "description": "Scopri l’abbazia cistercense di Stams, fondata nel 1273: basilica barocca, altare dell’Albero della Vita e cripta principesca.",
    "kicker": "Il patrimonio spirituale e artistico del Tirolo nella valle dell’Inn",
    "lead": "Nell’ampia valle dell’Inn sorge Stams, abbazia cistercense destinata a ospitare le tombe dei sovrani tirolesi, dove le origini medievali incontrano lo splendore barocco.",
    "support": "Esplora il complesso monastico e il paesaggio tirolese sulla mappa Europe Explorer.",
    "cta": "Esplora l’abbazia di Stams sulla mappa",
    "storyTitle": "Un’abbazia custode della memoria tirolese",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa abbaziale fu consacrata nel 1284 e nel 1984 elevata a basilica minore.",
    "imageAlt": "Abbazia cistercense di Stams con torri barocche e montagne tirolesi sullo sfondo",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "L’abbazia di Stams fu fondata nel 1273 dal conte tirolese Meinhard II e dalla moglie Elisabetta di Baviera. Il monastero cistercense doveva diventare la sepoltura dei principi del Tirolo e un centro spirituale nella valle dell’Inn. I primi monaci arrivarono dall’abbazia di Kaisheim e la nuova chiesa fu consacrata il 5 novembre 1284. La struttura romanica ricevette nel XVIII secolo un magnifico interno barocco: Johann Georg Wolcker dipinse gli affreschi, Franz Xaver Feuchtmayer realizzò gli stucchi e l’architetto di corte Georg Anton Gumpp guidò la trasformazione. Spiccano l’altare barocco dell’Albero della Vita, ricco di figure scolpite, e la cripta principesca legata alla storia dinastica tirolese. Un grande incendio nel 1593 rese necessaria la ricostruzione, seguita da importanti lavori tra il 1650 e il 1750. Il monastero fu soppresso nel XIX secolo e ripristinato nel 1816, ma i nazisti lo sciolsero nuovamente nel 1939. La vita monastica tornò dopo la guerra. Stams unisce oggi secoli di arte sacra, memoria regionale e una comunità cistercense ancora viva.",
    "distance": "circa",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "",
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
    "name": "Stift Stams",
    "country": "Oostenrijk",
    "locale": "nl_AT",
    "title": "Stift Stams – barok klooster en vorstelijke crypte in Tirol | Europe Explorer",
    "description": "Ontdek de cisterciënzerabdij Stams, gesticht in 1273, met de barokke basiliek, het beroemde Levensboomaltaar en de vorstelijke crypte.",
    "kicker": "Tirols spirituele en artistieke erfgoed in het Inndal",
    "lead": "In het brede Inndal ligt Stift Stams, een cisterciënzerabdij die als grafplaats voor de Tiroler heersers werd gesticht en waar middeleeuwse oorsprong en barokke pracht samenkomen.",
    "support": "Verken het kloostercomplex en zijn ligging in het Tiroler landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Stift Stams op de kaart",
    "storyTitle": "Een abdij die de herinnering aan Tirol bewaart",
    "factLabel": "Wist je dat?",
    "fact": "De abdijkerk werd in 1284 ingewijd en kreeg in 1984 de status van basilica minor.",
    "imageAlt": "Cisterciënzerabdij Stams met barokke torens tegen de Tiroler bergen",
    "tag": "ONTDEKKINGSKAART",
    "story": "Stift Stams werd in 1273 gesticht door de Tiroler graaf Meinhard II en zijn echtgenote Elisabeth van Beieren. De cisterciënzerabdij moest dienen als grafplaats voor de Tiroler landsheren en als geestelijk centrum in het Inndal. De eerste monniken kwamen uit de abdij Kaisheim; de nieuwe kerk werd op 5 november 1284 ingewijd. Het romaanse gebouw kreeg in de achttiende eeuw een indrukwekkend barok interieur: Johann Georg Wolcker schilderde de fresco’s, Franz Xaver Feuchtmayer maakte het stucwerk en hofarchitect Georg Anton Gumpp leidde de verbouwing. Bijzonder zijn het vroegbarokke Levensboomaltaar met vele beelden en de vorstelijke crypte, verbonden met de dynastieke geschiedenis van Tirol. Een grote brand in 1593 maakte herstel noodzakelijk, waarna tussen 1650 en 1750 omvangrijke bouwwerkzaamheden volgden. In de negentiende eeuw werd het klooster opgeheven en in 1816 hersteld; de nazi’s ontbonden het opnieuw in 1939. Na de oorlog keerde het kloosterleven terug. Stams brengt zo eeuwen religieuze kunst, regionale geschiedenis en een nog altijd levende cisterciënzergemeenschap samen.",
    "distance": "ca.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "",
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
 const relatedCards=''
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

</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
