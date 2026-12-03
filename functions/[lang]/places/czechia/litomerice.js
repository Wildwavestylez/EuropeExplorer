import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import relationsData from '../../../../data/geography/relations-data.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/litomerice'
const CENTER = { lat: '50.53348', lon: '14.13181', zoom: '16' }
const REPRESENTATIVE = { lat: 50.53348, lon: 14.13181 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Litom%C4%9B%C5%99ice_Sv_%C5%A0t%C4%9Bp%C3%A1n.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Litom%C4%9B%C5%99ice_Sv_%C5%A0t%C4%9Bp%C3%A1n.jpg',
  author: 'Karelj',
  license: 'Public domain',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const COUNTRY = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Litoměřice – královské město nad soutokem Labe a Ohře | Europe Explorer",
    "description": "Objevte Litoměřice, královské město s katedrálou sv. Štěpána, věží Kalich, středověkým podzemím a příběhem K. H. Máchy.",
    "kicker": "Královské město věží, vína a příběhů nad Labem",
    "lead": "Na soutoku Labe a Ohře leží jedno z nejpůvabnějších historických měst severních Čech. Barevné renesanční domy, věž Kalich a katedrála sv. Štěpána vytvářejí panorama, které se nad řekou poznává na první pohled.",
    "support": "Mapa Europe Exploreru vás zavede do historického centra, na Mírové náměstí i na Dómský pahorek s katedrálou a biskupskou rezidencí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Osm století královského města nad dvěma řekami",
    "story": "Litoměřická krajina přitahovala obyvatele dávno před vznikem dnešního města. Na Dómském pahorku stálo přemyslovské správní hradiště a roku 1057 zde kníže Spytihněv II. založil kapitulu u svatého Štěpána. Právě tato tradice dala městu jeden z jeho nejvýraznějších symbolů: katedrálu na vyvýšeném místě nad Labem. Právní podoba královského města se začala utvářet roku 1219, kdy Přemysl Otakar I. udělil Litoměřicím městská práva. Díky poloze na Labi se město stalo důležitým obchodním centrem a říčním přístavem. Historické centrum si zachovalo gotické opevnění, renesanční a barokní měšťanské domy, starou radnici i kostely z různých období. Na náměstí přitahuje pozornost Dům U Kalicha, známý také jako Dům pod Bání. Jeho věž s vyhlídkou připomíná někdejší bohatství zdejších měšťanů. Nad střechami se zvedá Dómský pahorek s barokní katedrálou sv. Štěpána, zvonicí a biskupskou rezidencí. Litoměřice jsou sídlem biskupství od roku 1655. Pod centrem se skrývá síť středověkých sklepů a chodeb, z nichž část je přístupná návštěvníkům. S městem je spojen také básník Karel Hynek Mácha, který zde prožil poslední období života a roku 1836 zemřel. Litoměřice tak spojují raně středověké hradiště, královská privilegia, labský obchod, církevní dějiny i český romantismus.",
    "factLabel": "Věděli jste?",
    "fact": "Litoměřice získaly městská práva roku 1219 a jejich historické jádro je městskou památkovou rezervací od roku 1950. Z věže Kalich je za dobré viditelnosti výhled až k Řípu a hradu Hazmburk.",
    "imageAlt": "Katedrála svatého Štěpána se zvonicí nad historickými Litoměřicemi",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Leitmeritz – königliche Stadt am Zusammenfluss von Elbe und Eger | Europe Explorer",
    "description": "Entdecken Sie Leitmeritz mit der St.-Stephans-Kathedrale, dem Kalich-Turm, mittelalterlichen Kellern und dem Dichter Karel Hynek Mácha.",
    "kicker": "Eine Königsstadt voller Türme, Wein und Geschichten an der Elbe",
    "lead": "Am Zusammenfluss von Elbe und Eger liegt eine der schönsten historischen Städte Nordböhmens. Renaissancehäuser, der Kalich-Turm und die St.-Stephans-Kathedrale prägen ein unverwechselbares Stadtbild über dem Fluss.",
    "support": "Die Europe-Explorer-Karte führt Sie in die Altstadt, zum Friedensplatz und auf den Domhügel mit Kathedrale und Bischofsresidenz.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Acht Jahrhunderte königlicher Stadtgeschichte zwischen zwei Flüssen",
    "story": "Die Gegend war lange vor der heutigen Stadt besiedelt. Auf dem Domhügel lag ein frühmittelalterlicher Verwaltungsplatz; 1057 gründete Fürst Spytihněv II. dort das Kapitel bei St. Stephan. Die Kathedrale auf dem Hügel ist bis heute eines der Wahrzeichen von Leitmeritz. Die Entwicklung zur königlichen Stadt begann 1219, als Přemysl Ottokar I. Stadtrechte verlieh. Durch die Lage an der Elbe wurde Leitmeritz ein wichtiger Handelsplatz und Flusshafen. Die Altstadt bewahrt gotische Befestigungen, Renaissance- und Barockhäuser, das alte Rathaus und Kirchen aus mehreren Epochen. Am Marktplatz fällt das Haus zum Kelch auf, dessen Aussichtsturm an den Wohlstand der Bürger erinnert. Über den Dächern erhebt sich der Domhügel mit der barocken St.-Stephans-Kathedrale, dem Glockenturm und der Bischofsresidenz. Leitmeritz ist seit 1655 Bischofssitz. Unter dem Zentrum erstreckt sich ein Netz mittelalterlicher Keller und Gänge, von denen Teile besichtigt werden können. Der Dichter Karel Hynek Mácha verbrachte hier seine letzten Lebensmonate und starb 1836 in Leitmeritz. Die Stadt verbindet frühmittelalterliche Geschichte, königliche Privilegien, Elbehandel und tschechische Romantik.",
    "factLabel": "Schon gewusst?",
    "fact": "Leitmeritz erhielt 1219 Stadtrechte; die Altstadt steht seit 1950 unter Denkmalschutz. Vom Kalich-Turm reicht der Blick bei guter Sicht bis zum Berg Říp und zur Burg Házmburk.",
    "imageAlt": "Die St.-Stephans-Kathedrale mit Glockenturm über der historischen Stadt Leitmeritz",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Litoměřice – the royal town above the Elbe and Ohře confluence | Europe Explorer",
    "description": "Discover Litoměřice: a historic royal town with St Stephen’s Cathedral, the Kalich lookout tower, medieval cellars and poet Karel Hynek Mácha.",
    "kicker": "A royal town of towers, wine and stories above the Elbe",
    "lead": "At the meeting of the Elbe and Ohře rivers lies one of northern Bohemia’s most charming historic towns. Colourful Renaissance houses, the Kalich tower and St Stephen’s Cathedral create a skyline that is instantly recognisable above the river.",
    "support": "The Europe Explorer map takes you into the historic centre, to Mírové Square and up to the cathedral hill with its cathedral and bishop’s residence.",
    "cta": "Explore on the map",
    "storyTitle": "Eight centuries of royal-town history between two rivers",
    "story": "The Litoměřice landscape was settled long before the present-day town took shape. A Přemyslid stronghold stood on the cathedral hill, where Prince Spytihněv II founded the collegiate chapter of St Stephen in 1057. The cathedral rising above the Elbe remains one of the town’s defining landmarks. Litoměřice began its legal life as a royal town in 1219, when King Přemysl Ottokar I granted it municipal rights. Its position on the Elbe made it an important trading centre and river port. The historic centre displays Gothic fortifications, Renaissance and Baroque burgher houses, the old town hall and churches from several periods. The House at the Chalice, Dům U Kalicha, stands out on the square; its rooftop lookout recalls the wealth of the town’s merchants. Above the rooftops rises the cathedral hill, crowned by the Baroque Cathedral of St Stephen, a separate bell tower and the bishop’s residence. Litoměřice has been a bishopric seat since 1655. Beneath the centre lies a network of medieval cellars and underground passages, parts of which can be visited. Czech Romantic poet Karel Hynek Mácha spent his final months here and died in Litoměřice in 1836. The town brings together early medieval history, royal privileges, Elbe trade and Czech Romanticism.",
    "factLabel": "Did you know?",
    "fact": "Litoměřice received town rights in 1219, and its historic core has been an urban conservation area since 1950. On a clear day, the Kalich tower offers views towards Mount Říp and Hazmburk Castle.",
    "imageAlt": "St Stephen’s Cathedral and its bell tower rising above historic Litoměřice",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Litoměřice – ciudad real en la confluencia del Elba y el Ohře | Europe Explorer",
    "description": "Descubre Litoměřice, ciudad histórica con la catedral de San Esteban, la torre Kalich, bodegas medievales y el poeta Karel Hynek Mácha.",
    "kicker": "Una ciudad real de torres, vino e historias junto al Elba",
    "lead": "En la confluencia del Elba y el Ohře se encuentra una de las ciudades históricas más atractivas del norte de Bohemia. Casas renacentistas, la torre Kalich y la catedral de San Esteban dibujan un perfil inconfundible sobre el río.",
    "support": "El mapa de Europe Explorer te lleva al centro histórico, a la plaza Mírové y a la colina de la catedral con el templo y la residencia episcopal.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Ocho siglos de historia de una ciudad real entre dos ríos",
    "story": "El territorio de Litoměřice estuvo habitado mucho antes de surgir la ciudad actual. En la colina de la catedral había un asentamiento administrativo de los Přemyslidas; en 1057, el príncipe Spytihněv II fundó allí el cabildo de San Esteban. La catedral elevada sobre el Elba sigue siendo uno de los símbolos de la ciudad. Litoměřice adquirió personalidad jurídica como ciudad real en 1219, cuando Přemysl Otakar I le concedió derechos municipales. Su posición junto al Elba la convirtió en un centro comercial y puerto fluvial. El casco histórico conserva fortificaciones góticas, casas renacentistas y barrocas, el antiguo ayuntamiento e iglesias de distintas épocas. En la plaza destaca la Casa del Cáliz, cuya torre mirador recuerda la prosperidad de los comerciantes. Por encima de los tejados se alza la colina de la catedral, con el templo barroco de San Esteban, su campanario y la residencia episcopal. Litoměřice es sede episcopal desde 1655. Bajo el centro histórico se extiende una red de bodegas y pasadizos medievales, parte de la cual puede visitarse. El poeta romántico Karel Hynek Mácha pasó aquí sus últimos meses y murió en 1836. Litoměřice reúne historia medieval, privilegios reales, comercio fluvial y romanticismo checo.",
    "factLabel": "¿Sabías que…?",
    "fact": "Litoměřice obtuvo sus derechos municipales en 1219 y su centro histórico es zona de conservación urbana desde 1950. Desde la torre Kalich se divisan el monte Říp y el castillo de Hazmburk en días despejados.",
    "imageAlt": "La catedral de San Esteban y su campanario sobre la histórica ciudad de Litoměřice",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Litoměřice – cité royale au confluent de l’Elbe et de l’Ohře | Europe Explorer",
    "description": "Découvrez Litoměřice, ville historique avec la cathédrale Saint-Étienne, la tour Kalich, les caves médiévales et le poète Karel Hynek Mácha.",
    "kicker": "Une cité royale de tours, de vin et d’histoires au-dessus de l’Elbe",
    "lead": "Au confluent de l’Elbe et de l’Ohře se trouve l’une des plus belles villes historiques de Bohême du Nord. Maisons Renaissance, tour Kalich et cathédrale Saint-Étienne composent une silhouette remarquable au-dessus du fleuve.",
    "support": "La carte Europe Explorer vous conduit dans le centre historique, sur la place Mírové et jusqu’à la colline de la cathédrale et à la résidence épiscopale.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Huit siècles d’histoire royale entre deux fleuves",
    "story": "Le territoire de Litoměřice était habité bien avant la naissance de la ville actuelle. Une place forte des Přemyslides se trouvait sur la colline de la cathédrale ; en 1057, le prince Spytihněv II y fonda le chapitre Saint-Étienne. La cathédrale dominant l’Elbe demeure l’un des monuments emblématiques de la ville. Litoměřice prit le statut de ville royale en 1219, lorsque Přemysl Otakar Ier lui accorda des droits municipaux. Sa situation sur l’Elbe en fit un important centre commercial et port fluvial. Le centre historique conserve des fortifications gothiques, des maisons Renaissance et baroques, l’ancien hôtel de ville et des églises de plusieurs époques. La Maison au Calice, Dům U Kalicha, attire le regard avec sa tour-belvédère, souvenir de la prospérité des marchands. Au-dessus des toits s’élève la colline de la cathédrale, avec la cathédrale baroque Saint-Étienne, son clocher indépendant et la résidence épiscopale. Litoměřice est siège épiscopal depuis 1655. Sous le centre s’étend un réseau de caves et de passages médiévaux, dont une partie est accessible aux visiteurs. Le poète romantique tchèque Karel Hynek Mácha y passa ses derniers mois et mourut en 1836. La ville associe ainsi histoire médiévale, privilèges royaux, commerce sur l’Elbe et romantisme tchèque.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Litoměřice reçut ses droits municipaux en 1219 et son centre historique est classé zone de conservation urbaine depuis 1950. Par temps clair, la tour Kalich offre une vue vers le mont Říp et le château de Hazmburk.",
    "imageAlt": "La cathédrale Saint-Étienne et son clocher dominant la ville historique de Litoměřice",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Litoměřice – città reale alla confluenza tra Elba e Ohře | Europe Explorer",
    "description": "Scopri Litoměřice: città storica con la cattedrale di Santo Stefano, la torre Kalich, le cantine medievali e il poeta Karel Hynek Mácha.",
    "kicker": "Una città reale di torri, vino e storie sopra l’Elba",
    "lead": "Alla confluenza dell’Elba e dell’Ohře sorge una delle città storiche più affascinanti della Boemia settentrionale. Case rinascimentali, la torre Kalich e la cattedrale di Santo Stefano disegnano un profilo inconfondibile sopra il fiume.",
    "support": "La mappa di Europe Explorer ti conduce nel centro storico, in piazza Mírové e sulla collina della cattedrale con il duomo e la residenza vescovile.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Otto secoli di storia di una città reale tra due fiumi",
    "story": "Il territorio di Litoměřice era abitato molto prima della nascita della città attuale. Sulla collina della cattedrale sorgeva un centro amministrativo dei Přemyslidi; nel 1057 il principe Spytihněv II vi fondò il capitolo collegiale di Santo Stefano. La cattedrale che domina l’Elba è ancora oggi uno dei simboli della città. Litoměřice divenne città reale nel 1219, quando Přemysl Otakar I concesse i diritti municipali. La posizione sull’Elba rese la città un importante centro commerciale e porto fluviale. Il centro storico conserva fortificazioni gotiche, case rinascimentali e barocche, l’antico municipio e chiese di epoche diverse. In piazza spicca la Casa del Calice, Dům U Kalicha, con la sua torre panoramica, memoria della prosperità dei mercanti. Sopra i tetti si innalza la collina della cattedrale, con il duomo barocco di Santo Stefano, il campanile separato e la residenza vescovile. Litoměřice è sede vescovile dal 1655. Sotto il centro storico si estende una rete di cantine e passaggi medievali, in parte visitabili. Il poeta romantico ceco Karel Hynek Mácha trascorse qui gli ultimi mesi della sua vita e morì nel 1836. La città unisce così storia medievale, privilegi reali, commercio fluviale e romanticismo ceco.",
    "factLabel": "Lo sapevi?",
    "fact": "Litoměřice ottenne i diritti municipali nel 1219 e il centro storico è area di conservazione urbana dal 1950. Dalla torre Kalich, nelle giornate limpide, si vedono il monte Říp e il castello di Hazmburk.",
    "imageAlt": "La cattedrale di Santo Stefano e il suo campanile sopra la città storica di Litoměřice",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Litoměřice – koninklijke stad aan de samenvloeiing van de Elbe en Ohře | Europe Explorer",
    "description": "Ontdek Litoměřice: een historische koningsstad met de Sint-Stefanuskathedraal, de Kalich-uitkijktoren, middeleeuwse kelders en dichter Karel Hynek Mácha.",
    "kicker": "Een koningsstad van torens, wijn en verhalen boven de Elbe",
    "lead": "Aan de samenvloeiing van de Elbe en de Ohře ligt een van de mooiste historische steden van Noord-Bohemen. Kleurrijke renaissancehuizen, de Kalich-toren en de Sint-Stefanuskathedraal vormen samen een herkenbare skyline boven de rivier.",
    "support": "De kaart van Europe Explorer brengt je naar het historische centrum, het Mírové-plein en de kathedraalheuvel met de kathedraal en bisschopsresidentie.",
    "cta": "Verken op de kaart",
    "storyTitle": "Acht eeuwen koninklijke stadsgeschiedenis tussen twee rivieren",
    "story": "Het landschap rond Litoměřice werd al bewoond voordat de huidige stad ontstond. Op de kathedraalheuvel lag een vroegmiddeleeuws bestuurscentrum van de Přemysliden; in 1057 stichtte prins Spytihněv II hier het kapittel van Sint-Stefanus. De kathedraal boven de Elbe is nog altijd een van de herkenningspunten van de stad. Litoměřice kreeg in 1219 de status van koningsstad, toen Přemysl Otakar I stadsrechten verleende. Door de ligging aan de Elbe werd de stad een belangrijk handelscentrum en rivierhaven. De historische binnenstad bewaart gotische verdedigingswerken, renaissance- en barokke koopmanshuizen, het oude stadhuis en kerken uit verschillende perioden. Het Huis aan de Kelk, Dům U Kalicha, valt op door zijn uitkijktoren, die herinnert aan de welvaart van de burgers. Boven de daken ligt de kathedraalheuvel met de barokke Sint-Stefanuskathedraal, de vrijstaande klokkentoren en de bisschopsresidentie. Litoměřice is sinds 1655 een bisschopszetel. Onder het centrum ligt een netwerk van middeleeuwse kelders en gangen, waarvan een deel toegankelijk is. De Tsjechische romantische dichter Karel Hynek Mácha bracht hier zijn laatste levensmaanden door en stierf in 1836. Litoměřice verbindt zo middeleeuwse geschiedenis, koninklijke privileges, Elbehandel en Tsjechische romantiek.",
    "factLabel": "Wist je dat?",
    "fact": "Litoměřice kreeg in 1219 stadsrechten en de historische binnenstad is sinds 1950 een beschermd stadsgezicht. Vanaf de Kalich-toren kijk je bij helder weer uit richting de berg Říp en kasteel Hazmburk.",
    "imageAlt": "De Sint-Stefanuskathedraal met klokkentoren boven het historische Litoměřice",
    "back": "Terug naar Tsjechië"
  }
}
const RELATED_COPY = {
cs:{heading:'Pokračujte v objevování Evropy',intro:'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.'},
de:{heading:'Europa weiter entdecken',intro:'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.'},
en:{heading:'Keep exploring Europe',intro:'The eight closest other destinations by straight-line distance, regardless of regional or national borders.'},
es:{heading:'Sigue descubriendo Europa',intro:'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.'},
fr:{heading:'Continuez à explorer l’Europe',intro:'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.'},
it:{heading:'Continua a esplorare l’Europa',intro:'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.'},
nl:{heading:'Ontdek verder in Europa',intro:'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.'}
}
const DISTANCE = { cs:'přibližně', de:'ca.', en:'approx.', es:'aprox.', fr:'env.', it:'circa', nl:'ca.' }
const TYPE = {
cs:{city:'město',landmark:'památka',historic_area:'historická oblast',museum:'muzeum',natural_place:'přírodní místo',other:'destinace'},
de:{city:'Stadt',landmark:'Sehenswürdigkeit',historic_area:'historisches Gebiet',museum:'Museum',natural_place:'Naturgebiet',other:'Reiseziel'},
en:{city:'city',landmark:'landmark',historic_area:'historic area',museum:'museum',natural_place:'natural place',other:'destination'},
es:{city:'ciudad',landmark:'monumento',historic_area:'zona histórica',museum:'museo',natural_place:'espacio natural',other:'destino'},
fr:{city:'ville',landmark:'monument',historic_area:'quartier historique',museum:'musée',natural_place:'site naturel',other:'destination'},
it:{city:'città',landmark:'monumento',historic_area:'area storica',museum:'museo',natural_place:'luogo naturale',other:'destinazione'},
nl:{city:'stad',landmark:'bezienswaardigheid',historic_area:'historisch gebied',museum:'museum',natural_place:'natuurgebied',other:'bestemming'}
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
function relatedHtml(lang) {
  const copy = RELATED_COPY[lang]
  const links = relationsData.relations?.['cz-litomerice']?.[lang] ?? []
  if (!copy || !links.length) return ''
  const cards = links.map(item => {
    const type = TYPE[lang][item.type] || TYPE[lang].other
    return '<a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><strong>' + escapeHtml(item.name) + '</strong><span>' + escapeHtml(type) + '</span><small>' + escapeHtml(DISTANCE[lang]) + ' ' + item.distance_km + ' km</small></a>'
  }).join('')
  return '<section class="related" aria-labelledby="related-title"><div class="related-inner"><h2 id="related-title">' + escapeHtml(copy.heading) + '</h2><p class="related-intro">' + escapeHtml(copy.intro) + '</p><div class="related-grid">' + cards + '</div></div></section>'
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:regionUrl }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Litoměřice', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Litoměřice', alternateName:['Leitmeritz','Leitmeritz-Schönau'], containedInPlace:{ '@type':'AdministrativeArea', name:'Ústecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px) 54px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:0 auto}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:0 0 10px}.related-intro{color:#aab8c2;line-height:1.7;margin:0 0 22px}.related-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:10px;background:#142437;color:#eef2f4;text-decoration:none;min-width:0}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px;line-height:1.55}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}.related-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.related-grid{grid-template-columns:1fr}}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:520px){.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Litoměřice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Litoměřice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2100" height="1367" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml(lang)}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
