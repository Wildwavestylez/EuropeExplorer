// Seven-language destination guide for Havlíčkův Brod and its historic centre.
import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../../functions/_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/havlickuv-brod'
const CENTER = { lat: '49.607056', lon: '15.579000', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Havl%C3%AD%C4%8Dk%C5%AFv_Brod-town_square.jpg/1280px-Havl%C3%AD%C4%8Dk%C5%AFv_Brod-town_square.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Havl%C3%AD%C4%8Dk%C5%AFv_Brod-town_square.jpg',
  author: 'Dguendel',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Havlíčkův Brod – historické město na březích Sázavy | Europe Explorer",
    "description": "Objevte Havlíčkův Brod: Havlíčkovo náměstí, Starou radnici s legendou o Hnátovi, kostel Nanebevzetí Panny Marie, Štáflovu chalupu a park Budoucnost.",
    "kicker": "Město stříbra, příběhů a řeky Sázavy",
    "lead": "Na staré Haberské stezce vyrostlo město, které si dodnes uchovalo středověké uličky, barokní náměstí, stopy hornické minulosti i příběhy Karla Havlíčka Borovského a tajemného hlásného Hnáta.",
    "support": "Prozkoumejte historické centrum, památky i zelené údolí Sázavy na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od stříbrného brodu k městu Havlíčka Borovského",
    "factLabel": "Věděli jste?",
    "fact": "Hodiny na věži kostela Nanebevzetí Panny Marie mají neobvyklý ciferník se 24 číslicemi místo obvyklých dvanácti.",
    "imageAlt": "Historické domy na Havlíčkově náměstí a kostel Nanebevzetí Panny Marie v Havlíčkově Brodě.",
    "back": "Zpět na Českou republiku",
    "story": "Příběh Havlíčkova Brodu začíná u brodu přes řeku Sázavu, kudy vedla významná Haberská stezka spojující Čechy a Moravu. Na počátku 13. století tu vznikla osada, která rychle zbohatla díky stříbrným rudám v okolí. Hornická osada získala městská práva a podle německy mluvících havířů a řádu německých rytířů se jí začalo říkat Německý Brod. Ve 14. století město obepnuly kamenné hradby s branami a jeho dodnes čitelný půdorys se soustředil kolem rozlehlého náměstí. Dnešní Havlíčkovo náměstí lemují měšťanské domy, Havlíčkův dům s expozicí věnovanou novináři a spisovateli Karlu Havlíčkovi Borovskému i Stará radnice, jejíž renesanční štít střeží kostra legendárního hlásného Hnáta. Podle pověsti zradil město a jeho kostra dodnes připomíná příběh o zradě. Nedaleko stojí kostel Nanebevzetí Panny Marie z konce 13. století; jeho věž proslulá ciferníkem s 24 hodinami nabízí výhled na historické střechy. Středověkou atmosféru doplňuje roubená Štáflova chalupa a zbytky opevnění. Za odpočinkem zamiřte do parku Budoucnost, soustavy zelených ploch a rybníků podél Cihlářského potoka. Město dostalo dnešní jméno v roce 1945 na počest Karla Havlíčka Borovského, který zde žil před nuceným odchodem do Brixenu. Havlíčkův Brod tak spojuje hornickou minulost, literární paměť, lidové pověsti a příjemnou krajinu kolem Sázavy."
  },
  "de": {
    "locale": "de_DE",
    "title": "Havlíčkův Brod – historische Stadt am Ufer der Sázava | Europe Explorer",
    "description": "Entdecken Sie Havlíčkův Brod mit dem Havlíček-Platz, dem Alten Rathaus und der Legende von Hnát, der Marienkirche, dem Štáfl-Haus und dem Park Budoucnost.",
    "kicker": "Eine Stadt des Silbers, der Geschichten und der Sázava",
    "lead": "An der alten Haberská-Handelsstraße entstand eine Stadt mit mittelalterlichen Gassen, einem barocken Marktplatz, Spuren des Silberbergbaus und den Geschichten von Karel Havlíček Borovský und dem Wächter Hnát.",
    "support": "Entdecken Sie die historische Altstadt, ihre Denkmäler und das grüne Sázava-Tal auf der Karte von Europe Explorer.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Silberfurtort zur Stadt Havlíček Borovskýs",
    "factLabel": "Schon gewusst?",
    "fact": "Die Turmuhr der Marienkirche besitzt ein ungewöhnliches Zifferblatt mit 24 statt der üblichen zwölf Stunden.",
    "imageAlt": "Historische Häuser am Havlíček-Platz und die Marienkirche in Havlíčkův Brod.",
    "back": "Zurück zu Tschechien",
    "story": "Die Geschichte von Havlíčkův Brod beginnt an einer Furt durch die Sázava, an der die bedeutende Haberská-Handelsstraße zwischen Böhmen und Mähren verlief. Zu Beginn des 13. Jahrhunderts entstand hier eine Siedlung, die durch die Silbervorkommen der Umgebung rasch wohlhabend wurde. Aus dem Bergbauort wurde eine Stadt mit Rechten; wegen der deutschsprachigen Bergleute und des Deutschen Ritterordens erhielt sie den Namen Deutschbrod. Im 14. Jahrhundert umgaben steinerne Mauern mit Toren die Stadt. Ihr mittelalterlicher Grundriss ist rund um den großen Platz bis heute gut erkennbar. Der heutige Havlíček-Platz wird von Bürgerhäusern geprägt. Hier steht auch das Havlíček-Haus mit einer Ausstellung über den Journalisten und Schriftsteller Karel Havlíček Borovský sowie das Alte Rathaus. In dessen Renaissancegiebel erinnert das Skelett des sagenhaften Nachtwächters Hnát an eine Geschichte über Verrat. Ganz in der Nähe erhebt sich die Mariä-Himmelfahrt-Kirche aus dem späten 13. Jahrhundert. Ihre Turmuhr mit 24 Stunden bietet einen ungewöhnlichen Blickfang über den Dächern der Altstadt. Das mittelalterliche Flair ergänzen das gezimmerte Štáfl-Haus und Reste der Stadtbefestigung. Ruhe findet man im Park Budoucnost, einer grünen Folge von Teichen und Wegen entlang des Baches Cihlářský potok. Seit 1945 trägt die Stadt den Namen des Publizisten Karel Havlíček Borovský, der hier vor seiner Verbannung nach Brixen lebte. Havlíčkův Brod verbindet so Bergbaugeschichte, literarisches Erbe, lokale Legenden und die Landschaft der Sázava."
  },
  "en": {
    "locale": "en_US",
    "title": "Havlíčkův Brod – a historic town on the banks of the Sázava | Europe Explorer",
    "description": "Discover Havlíčkův Brod: Havlíček Square, the Old Town Hall and the legend of Hnát, the Church of the Assumption, Štáfl House and Budoucnost Park.",
    "kicker": "A town of silver, stories and the Sázava River",
    "lead": "A medieval settlement grew beside the old Haberská trade route, leaving behind winding lanes, a Baroque square, traces of silver mining and the stories of writer Karel Havlíček Borovský and the watchman Hnát.",
    "support": "Explore the historic centre, landmarks and green Sázava valley on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a silver-mining ford to the town of Havlíček Borovský",
    "factLabel": "Did you know?",
    "fact": "The clock on the Church of the Assumption has an unusual dial showing 24 hours instead of the usual twelve.",
    "imageAlt": "Historic houses on Havlíček Square and the Church of the Assumption in Havlíčkův Brod.",
    "back": "Back to Czechia",
    "story": "The story of Havlíčkův Brod begins at a ford across the Sázava River, on the important Haberská route linking Bohemia and Moravia. A settlement grew here in the early thirteenth century and prospered thanks to silver ore in the surrounding hills. The mining community gained town rights and became known as Německý Brod, or Deutschbrod, reflecting the presence of German-speaking miners and the Teutonic Order. Stone walls and gates enclosed the town in the fourteenth century, and the medieval street plan can still be read around its broad central square. Today, Havlíček Square is lined with historic townhouses. The best-known is Havlíček House, which commemorates the journalist and writer Karel Havlíček Borovský. Nearby, the Old Town Hall displays a skeleton in its Renaissance gable, recalling the local legend of Hnát, a watchman said to have betrayed the town. The Church of the Assumption of the Virgin Mary, dating from the late thirteenth century, rises just off the square. Its tower has a remarkable clock face marked with all 24 hours and offers views over the old rooftops. The medieval atmosphere continues at Štáfl House, a rare timber-framed dwelling, and along surviving sections of the town walls. For a quieter walk, head to Budoucnost Park, a green chain of ponds and paths following Cihlářský Stream. In 1945 the town was renamed after Havlíček Borovský, who had lived here before being forcibly exiled to Brixen. The result is a place where mining heritage, literary history, local legends and the Sázava landscape meet."
  },
  "es": {
    "locale": "es_ES",
    "title": "Havlíčkův Brod – una ciudad histórica a orillas del río Sázava | Europe Explorer",
    "description": "Descubre Havlíčkův Brod: la plaza Havlíček, el Ayuntamiento Viejo y la leyenda de Hnát, la iglesia de la Asunción, la casa Štáfl y el parque Budoucnost.",
    "kicker": "Una ciudad de plata, historias y el río Sázava",
    "lead": "Junto a la antigua ruta comercial de Habry nació una ciudad que conserva callejuelas medievales, una plaza barroca, huellas de la minería de plata y las historias de Karel Havlíček Borovský y del vigilante Hnát.",
    "support": "Explora el casco histórico, sus monumentos y el verde valle del Sázava en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De un vado minero a la ciudad de Havlíček Borovský",
    "factLabel": "¿Sabías que…?",
    "fact": "El reloj de la torre de la iglesia de la Asunción tiene una esfera singular con 24 horas en lugar de las doce habituales.",
    "imageAlt": "Casas históricas de la plaza Havlíček y la iglesia de la Asunción en Havlíčkův Brod.",
    "back": "Volver a Chequia",
    "story": "La historia de Havlíčkův Brod comienza junto a un vado del río Sázava, por donde pasaba la importante ruta comercial de Habry que unía Bohemia y Moravia. A comienzos del siglo XIII surgió aquí un asentamiento que prosperó gracias a los minerales de plata de los alrededores. La comunidad minera obtuvo derechos de ciudad y recibió el nombre de Německý Brod, o Deutschbrod, por la presencia de mineros de habla alemana y de la Orden Teutónica. En el siglo XIV la ciudad quedó rodeada por murallas de piedra y puertas; su trazado medieval aún se reconoce alrededor de la amplia plaza central. Hoy, la plaza Havlíček está flanqueada por casas históricas. Destaca la casa Havlíček, dedicada al periodista y escritor Karel Havlíček Borovský. Cerca se encuentra el Ayuntamiento Viejo, cuyo frontón renacentista muestra un esqueleto relacionado con la leyenda de Hnát, un vigilante que habría traicionado a la ciudad. La iglesia de la Asunción de la Virgen María, de finales del siglo XIII, se alza junto a la plaza. Su torre tiene un reloj extraordinario con las 24 horas y ofrece vistas de los tejados antiguos. El ambiente medieval continúa en la casa Štáfl, una rara construcción de madera, y en los restos de las antiguas murallas. Para descansar, el parque Budoucnost ofrece estanques y senderos verdes junto al arroyo Cihlářský. En 1945 la ciudad adoptó el nombre del escritor Havlíček Borovský, que vivió aquí antes de ser desterrado a Brixen. Así se unen en Havlíčkův Brod la memoria minera, la historia literaria, las leyendas locales y el paisaje del Sázava."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Havlíčkův Brod – une ville historique au bord de la Sázava | Europe Explorer",
    "description": "Découvrez Havlíčkův Brod : la place Havlíček, l’ancien hôtel de ville et la légende de Hnát, l’église de l’Assomption, la maison Štáfl et le parc Budoucnost.",
    "kicker": "Une ville d’argent, d’histoires et de rivière",
    "lead": "Née sur l’ancienne route commerciale de Habry, la ville a conservé ses ruelles médiévales, sa place baroque, les traces de l’exploitation de l’argent et les récits de Karel Havlíček Borovský et du veilleur Hnát.",
    "support": "Explorez le centre historique, ses monuments et la vallée verdoyante de la Sázava sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du gué des mineurs à la ville de Havlíček Borovský",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’horloge de la tour de l’église de l’Assomption possède un cadran insolite indiquant 24 heures au lieu des douze habituelles.",
    "imageAlt": "Maisons historiques de la place Havlíček et église de l’Assomption à Havlíčkův Brod.",
    "back": "Retour en Tchéquie",
    "story": "L’histoire de Havlíčkův Brod commence à un gué sur la Sázava, situé sur l’importante route commerciale de Habry qui reliait la Bohême et la Moravie. Au début du XIIIe siècle, un village s’y développa grâce aux minerais d’argent des environs. La communauté minière obtint des droits urbains et prit le nom de Německý Brod, ou Deutschbrod, en raison de la présence de mineurs germanophones et de l’ordre Teutonique. Au XIVe siècle, des remparts de pierre et des portes entourèrent la ville ; son plan médiéval reste lisible autour de la vaste place centrale. Aujourd’hui, la place Havlíček est bordée de maisons anciennes. La plus célèbre est la maison Havlíček, qui rend hommage au journaliste et écrivain Karel Havlíček Borovský. Tout près, l’ancien hôtel de ville présente un squelette dans son pignon Renaissance, lié à la légende de Hnát, un veilleur qui aurait trahi la cité. L’église de l’Assomption de la Vierge Marie, datant de la fin du XIIIe siècle, se dresse au bord de la place. Sa tour porte une horloge remarquable à 24 heures et offre une vue sur les toits historiques. L’atmosphère médiévale se prolonge à la maison Štáfl, rare bâtiment à colombages, et le long des vestiges des fortifications. Pour une promenade paisible, le parc Budoucnost rassemble étangs et allées au bord du ruisseau Cihlářský. En 1945, la ville prit le nom de Havlíček Borovský, qui y avait vécu avant son exil forcé à Brixen. Havlíčkův Brod réunit ainsi patrimoine minier, mémoire littéraire, légendes locales et paysage de la Sázava."
  },
  "it": {
    "locale": "it_IT",
    "title": "Havlíčkův Brod – città storica sulle rive della Sázava | Europe Explorer",
    "description": "Scopri Havlíčkův Brod: piazza Havlíček, il Vecchio Municipio e la leggenda di Hnát, la chiesa dell’Assunzione, la casa Štáfl e il parco Budoucnost.",
    "kicker": "Una città d’argento, racconti e fiume",
    "lead": "Nata lungo l’antica via commerciale di Habry, la città conserva vicoli medievali, una piazza barocca, tracce delle miniere d’argento e le storie di Karel Havlíček Borovský e della sentinella Hnát.",
    "support": "Esplora il centro storico, i monumenti e la verde valle della Sázava sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da un guado minerario alla città di Havlíček Borovský",
    "factLabel": "Lo sapevi?",
    "fact": "L’orologio sulla torre della chiesa dell’Assunzione ha un quadrante insolito con 24 ore anziché le consuete dodici.",
    "imageAlt": "Edifici storici di piazza Havlíček e chiesa dell’Assunzione a Havlíčkův Brod.",
    "back": "Torna in Cechia",
    "story": "La storia di Havlíčkův Brod inizia presso un guado sul fiume Sázava, lungo l’importante via commerciale di Habry che collegava Boemia e Moravia. All’inizio del XIII secolo nacque qui un insediamento che prosperò grazie ai minerali d’argento della zona. La comunità mineraria ottenne i diritti di città e prese il nome di Německý Brod, o Deutschbrod, per la presenza di minatori di lingua tedesca e dell’Ordine Teutonico. Nel XIV secolo mura di pietra e porte circondarono la città; l’impianto medievale è ancora riconoscibile attorno alla grande piazza centrale. Oggi piazza Havlíček è fiancheggiata da case storiche. La più nota è la casa Havlíček, dedicata al giornalista e scrittore Karel Havlíček Borovský. Poco distante, il Vecchio Municipio mostra uno scheletro nel frontone rinascimentale, legato alla leggenda di Hnát, una sentinella che avrebbe tradito la città. La chiesa dell’Assunzione della Vergine Maria, della fine del XIII secolo, sorge accanto alla piazza. La sua torre ospita un insolito orologio con 24 ore e offre una vista sui tetti del centro storico. L’atmosfera medievale continua nella casa Štáfl, rara costruzione in legno, e nei resti delle fortificazioni. Per una passeggiata tranquilla c’è il parco Budoucnost, con stagni e sentieri lungo il torrente Cihlářský. Nel 1945 la città assunse il nome dello scrittore Havlíček Borovský, che vi aveva vissuto prima dell’esilio forzato a Brixen. Havlíčkův Brod unisce così memoria mineraria, storia letteraria, leggende locali e paesaggio fluviale."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Havlíčkův Brod – historische stad aan de oevers van de Sázava | Europe Explorer",
    "description": "Ontdek Havlíčkův Brod: het Havlíčekplein, het Oude Stadhuis en de legende van Hnát, de Maria-Hemelvaartkerk, het Štáfl-huis en park Budoucnost.",
    "kicker": "Een stad van zilver, verhalen en de Sázava",
    "lead": "Langs de oude handelsroute van Habry ontstond een stad met middeleeuwse straatjes, een barok plein, sporen van zilvermijnbouw en verhalen over schrijver Karel Havlíček Borovský en wachter Hnát.",
    "support": "Verken het historische centrum, de monumenten en de groene Sázava-vallei op de kaart van Europe Explorer.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van zilverdoorwaadbare plaats tot de stad van Havlíček Borovský",
    "factLabel": "Wist je dat?",
    "fact": "De torenklok van de Maria-Hemelvaartkerk heeft een bijzondere wijzerplaat met 24 uur in plaats van de gebruikelijke twaalf.",
    "imageAlt": "Historische huizen aan het Havlíčekplein en de Maria-Hemelvaartkerk in Havlíčkův Brod.",
    "back": "Terug naar Tsjechië",
    "story": "De geschiedenis van Havlíčkův Brod begint bij een doorwaadbare plaats in de rivier de Sázava, aan de belangrijke handelsroute van Habry tussen Bohemen en Moravië. Aan het begin van de dertiende eeuw ontstond hier een nederzetting die welvarend werd dankzij zilvererts in de omgeving. De mijnbouwgemeenschap kreeg stadsrechten en werd Německý Brod, of Deutschbrod, genoemd vanwege de Duitstalige mijnwerkers en de Duitse Orde. In de veertiende eeuw kreeg de stad stenen muren en poorten; het middeleeuwse stratenplan is rond het brede centrale plein nog goed te herkennen. Tegenwoordig wordt het Havlíčekplein omringd door historische herenhuizen. Het bekendste is het Havlíček-huis, gewijd aan journalist en schrijver Karel Havlíček Borovský. Vlakbij staat het Oude Stadhuis, met een skelet in de renaissancegevel dat herinnert aan de legende van Hnát, een nachtwaker die de stad zou hebben verraden. De Maria-Hemelvaartkerk uit het einde van de dertiende eeuw staat aan de rand van het plein. De toren heeft een bijzondere klok met 24 uur en biedt uitzicht over de oude daken. De middeleeuwse sfeer leeft voort in het Štáfl-huis, een zeldzaam houten gebouw, en in de overblijfselen van de stadsmuren. Voor een rustige wandeling is er park Budoucnost, met vijvers en paden langs de beek Cihlářský. In 1945 kreeg de stad haar huidige naam ter ere van Havlíček Borovský, die hier woonde voordat hij naar Brixen werd verbannen. Zo brengt Havlíčkův Brod mijnbouwgeschiedenis, literair erfgoed, lokale legendes en het landschap van de Sázava samen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-vysocina')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Havlíčkův Brod', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Havlíčkův Brod', alternateName: ['Deutschbrod'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.607056, longitude: 15.579000 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Havlíčkův Brod</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Havlíčkův Brod</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="860" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, 'cz-havlickuv-brod')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
