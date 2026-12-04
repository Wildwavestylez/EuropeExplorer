// Seven-language destination guide for Zelená hora and its historic centre.
import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../../functions/_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zelena-hora'
const CENTER = { lat: '49.5802', lon: '15.942058', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zelen%C3%A1_Hora_ve_%C5%BD%C4%8F%C3%A1%C5%99e_nad_S%C3%A1zavou.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Zelen%C3%A1_Hora_ve_%C5%BD%C4%8F%C3%A1%C5%99e_nad_S%C3%A1zavou.jpg',
  author: 'Karel od Žďáru',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Zelená hora – Santiniho poutní kostel sv. Jana Nepomuckého | Europe Explorer",
    "description": "Objevte poutní kostel sv. Jana Nepomuckého na Zelené hoře u Žďáru nad Sázavou, památku UNESCO a vrcholné dílo barokní gotiky Jana Blažeje Santiniho.",
    "kicker": "Hvězda Vysočiny zapsaná na seznamu UNESCO",
    "lead": "Na kopci nad Žďárem nad Sázavou stojí stavba, která jako by popírala běžná pravidla architektury. Santiniho poutní kostel propojuje gotickou inspiraci, barokní dynamiku a promyšlenou symboliku do jedinečného prostoru.",
    "support": "Poznejte poutní areál, jeho architekturu, symboliku i praktické informace pro návštěvu na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Pěticípá hvězda, která se stala architektonickým zázrakem",
    "factLabel": "Věděli jste?",
    "fact": "Kostel byl na Seznam světového dědictví UNESCO zapsán v roce 1994 jako mimořádné dílo barokní gotiky.",
    "imageAlt": "Poutní kostel sv. Jana Nepomuckého na Zelené hoře ve Žďáře nad Sázavou.",
    "back": "Zpět na Českou republiku",
    "story": "Zelená hora nad Žďárem nad Sázavou ukrývá jednu z nejpozoruhodnějších staveb českého baroka. Poutní kostel sv. Jana Nepomuckého vznikl v letech 1719–1727 podle návrhu Jana Blažeje Santiniho-Aichela, architekta, který dokázal spojit barokní výraz s gotickými tvary. Stavbu inicioval opat cisterciáckého kláštera Václav Vejmluva, velký ctitel Jana Nepomuckého. Kostel má půdorys pěticípé hvězdy a obklopuje jej kruhový ambit s pěti branami a pěti kaplemi. Číslo pět odkazuje k legendě o pěti hvězdách, které se podle tradice objevily nad místem, kde bylo nalezeno tělo světce ve Vltavě. Symbolika se promítá do půdorysu, oken, oltářů i dalších detailů. Santini vytvořil prostor, v němž se geometrie, světlo a duchovní význam navzájem doplňují. Poutní kostel byl v roce 1994 zapsán na Seznam světového dědictví UNESCO jako výjimečný příklad barokní gotiky a originálního architektonického konceptu. Areál si zachoval svou duchovní funkci a dodnes je cílem poutníků, milovníků architektury i návštěvníků z celého světa. Prohlídka vede od vstupní brány přes ambit až do centrálního prostoru kostela; průvodci vysvětlují příběh světce i Santiniho symbolický jazyk. Zelená hora není jen krásná silueta nad městem – je to promyšlená stavba, v níž se setkávají víra, matematika, světlo a umění."
  },
  "de": {
    "locale": "de_DE",
    "title": "Zelená hora – Santinis Wallfahrtskirche des heiligen Johannes Nepomuk | Europe Explorer",
    "description": "Entdecken Sie die Wallfahrtskirche des heiligen Johannes Nepomuk auf dem Grünen Berg bei Žďár nad Sázavou, ein UNESCO-Welterbe und Meisterwerk des Barockgotik.",
    "kicker": "Ein UNESCO-Stern über der Vysočina",
    "lead": "Auf einem Hügel über Žďár nad Sázavou steht ein Bauwerk, das die üblichen Regeln der Architektur zu überwinden scheint. Santinis Wallfahrtskirche verbindet gotische Anklänge, barocke Dynamik und eine vielschichtige Symbolik.",
    "support": "Entdecken Sie die Wallfahrtsanlage, ihre Architektur, Symbolik und Besucherinformationen auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Ein fünfzackiger Stern als architektonisches Wunder",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche wurde 1994 als außergewöhnliches Werk der Barockgotik in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Wallfahrtskirche des heiligen Johannes Nepomuk auf dem Grünen Berg bei Žďár nad Sázavou.",
    "back": "Zurück zu Tschechien",
    "story": "Auf dem Grünen Berg über Žďár nad Sázavou befindet sich eines der bemerkenswertesten Bauwerke des böhmischen Barock. Die Wallfahrtskirche des heiligen Johannes Nepomuk entstand zwischen 1719 und 1727 nach Plänen von Jan Blažej Santini-Aichel, der barocke Ausdruckskraft mit gotischen Formen verband. Initiator war Abt Václav Vejmluva vom Zisterzienserkloster, ein großer Verehrer des heiligen Johannes Nepomuk. Der Grundriss der Kirche bildet einen fünfzackigen Stern; sie wird von einem runden Kreuzgang mit fünf Toren und fünf Kapellen umgeben. Die Zahl fünf erinnert an die Legende von den fünf Sternen, die der Überlieferung nach über der Stelle erschienen, an der der Leichnam des Heiligen in der Moldau gefunden wurde. Diese Symbolik prägt Grundriss, Fenster, Altäre und viele architektonische Einzelheiten. Santini schuf einen Raum, in dem Geometrie, Licht und Spiritualität zu einer Einheit werden. 1994 wurde die Wallfahrtskirche als außergewöhnliches Beispiel der Barockgotik und als originelles architektonisches Konzept in die UNESCO-Welterbeliste aufgenommen. Die Anlage erfüllt weiterhin ihre religiöse Funktion und zieht Pilger, Architekturfreunde und Besucher aus aller Welt an. Der Rundgang führt vom Eingang durch den Kreuzgang in den zentralen Kirchenraum. Führungen erläutern die Legende des Heiligen und Santinis symbolische Bildsprache. Der Grüne Berg ist weit mehr als eine eindrucksvolle Silhouette über der Stadt: Er ist ein sorgfältig komponiertes Zusammenspiel von Glaube, Mathematik, Licht und Kunst."
  },
  "en": {
    "locale": "en_US",
    "title": "Zelená hora – Santini’s Pilgrimage Church of St John of Nepomuk | Europe Explorer",
    "description": "Discover the Pilgrimage Church of St John of Nepomuk on Zelená hora near Žďár nad Sázavou, a UNESCO World Heritage Site and masterpiece of Baroque Gothic architecture.",
    "kicker": "A UNESCO star above the Vysočina Highlands",
    "lead": "On a hill above Žďár nad Sázavou stands a building that seems to defy the usual rules of architecture. Santini’s pilgrimage church blends Gothic inspiration, Baroque movement and carefully layered symbolism.",
    "support": "Explore the pilgrimage complex, its architecture, symbolism and visitor information on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "The five-pointed star that became an architectural wonder",
    "factLabel": "Did you know?",
    "fact": "The church was inscribed on the UNESCO World Heritage List in 1994 as an exceptional work of Baroque Gothic architecture.",
    "imageAlt": "Pilgrimage Church of St John of Nepomuk on Zelená hora near Žďár nad Sázavou.",
    "back": "Back to Czechia",
    "story": "Zelená hora, the Green Hill above Žďár nad Sázavou, is home to one of the most extraordinary buildings of the Czech Baroque. The Pilgrimage Church of St John of Nepomuk was built between 1719 and 1727 to the design of Jan Blažej Santini-Aichel, an architect who fused Baroque expression with Gothic forms. The project was initiated by Václav Vejmluva, abbot of the nearby Cistercian monastery and a devoted admirer of St John of Nepomuk. The church follows the plan of a five-pointed star and is surrounded by a circular cloister with five gates and five chapels. The number five refers to the legend of five stars that, according to tradition, appeared above the place where the saint’s body was found in the Vltava River. This symbolism shapes the plan, windows, altars and many architectural details. Santini created a space in which geometry, light and spiritual meaning reinforce one another. In 1994 the pilgrimage church was inscribed on the UNESCO World Heritage List as an outstanding example of Baroque Gothic and an original architectural concept. The complex has retained its religious function and remains a destination for pilgrims, architecture enthusiasts and visitors from around the world. The visitor route leads from the entrance gate through the cloister into the central church space. Guided tours explain the saint’s story and the symbolic language embedded in Santini’s design. Zelená hora is more than a striking silhouette above the town: it is a carefully composed meeting of faith, mathematics, light and art."
  },
  "es": {
    "locale": "es_ES",
    "title": "Zelená hora – la iglesia de peregrinación de San Juan Nepomuceno de Santini | Europe Explorer",
    "description": "Descubre la iglesia de peregrinación de San Juan Nepomuceno en Zelená hora, cerca de Žďár nad Sázavou, Patrimonio Mundial de la UNESCO y obra maestra del gótico barroco.",
    "kicker": "Una estrella de la UNESCO sobre Vysočina",
    "lead": "En una colina sobre Žďár nad Sázavou se alza un edificio que parece desafiar las reglas habituales de la arquitectura. La iglesia de Santini une inspiración gótica, dinamismo barroco y una profunda simbología.",
    "support": "Descubre el recinto de peregrinación, su arquitectura, sus símbolos y la información para visitantes en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "La estrella de cinco puntas convertida en maravilla arquitectónica",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia fue inscrita en la Lista del Patrimonio Mundial de la UNESCO en 1994 como obra excepcional del gótico barroco.",
    "imageAlt": "Iglesia de peregrinación de San Juan Nepomuceno en Zelená hora, cerca de Žďár nad Sázavou.",
    "back": "Volver a Chequia",
    "story": "Zelená hora, la Colina Verde sobre Žďár nad Sázavou, alberga uno de los edificios más extraordinarios del barroco checo. La iglesia de peregrinación de San Juan Nepomuceno se construyó entre 1719 y 1727 según el proyecto de Jan Blažej Santini-Aichel, arquitecto que supo unir la expresión barroca con las formas góticas. La iniciativa partió del abad cisterciense Václav Vejmluva, gran devoto de San Juan Nepomuceno. La iglesia tiene una planta en forma de estrella de cinco puntas y está rodeada por un claustro circular con cinco puertas y cinco capillas. El número cinco recuerda la leyenda de las cinco estrellas que, según la tradición, aparecieron sobre el lugar donde se encontró el cuerpo del santo en el río Moldava. Esta simbología se refleja en la planta, las ventanas, los altares y numerosos detalles arquitectónicos. Santini creó un espacio donde geometría, luz y significado espiritual se complementan. En 1994 el santuario fue inscrito en la Lista del Patrimonio Mundial de la UNESCO como ejemplo excepcional del gótico barroco y concepto arquitectónico original. El recinto mantiene su función religiosa y sigue atrayendo a peregrinos, amantes de la arquitectura y visitantes de todo el mundo. La visita conduce desde la puerta principal por el claustro hasta el espacio central de la iglesia. Las visitas guiadas explican la historia del santo y el lenguaje simbólico de Santini. Zelená hora es mucho más que una silueta llamativa sobre la ciudad: es un encuentro cuidadosamente diseñado entre fe, matemáticas, luz y arte."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Zelená hora – l’église de pèlerinage Saint-Jean-Népomucène de Santini | Europe Explorer",
    "description": "Découvrez l’église de pèlerinage Saint-Jean-Népomucène sur Zelená hora, près de Žďár nad Sázavou, site UNESCO et chef-d’œuvre du gothique baroque.",
    "kicker": "Une étoile UNESCO au-dessus de la Vysočina",
    "lead": "Sur une colline dominant Žďár nad Sázavou se dresse un édifice qui semble défier les règles ordinaires de l’architecture. L’église de Santini unit inspiration gothique, mouvement baroque et symbolisme savamment construit.",
    "support": "Découvrez le sanctuaire, son architecture, ses symboles et les informations pratiques sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "L’étoile à cinq branches devenue merveille architecturale",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église a été inscrite sur la Liste du patrimoine mondial de l’UNESCO en 1994 comme œuvre exceptionnelle du gothique baroque.",
    "imageAlt": "Église de pèlerinage Saint-Jean-Népomucène sur Zelená hora, près de Žďár nad Sázavou.",
    "back": "Retour en Tchéquie",
    "story": "Zelená hora, la Colline Verte qui domine Žďár nad Sázavou, abrite l’un des édifices les plus remarquables du baroque tchèque. L’église de pèlerinage Saint-Jean-Népomucène fut construite entre 1719 et 1727 d’après les plans de Jan Blažej Santini-Aichel, architecte qui associa l’expression baroque aux formes gothiques. Le projet fut lancé par Václav Vejmluva, abbé du monastère cistercien voisin et grand dévot de saint Jean Népomucène. L’église adopte un plan en étoile à cinq branches et s’inscrit dans un cloître circulaire doté de cinq portes et de cinq chapelles. Le chiffre cinq rappelle la légende des cinq étoiles qui seraient apparues, selon la tradition, au-dessus du lieu où le corps du saint fut retrouvé dans la Vltava. Cette symbolique se retrouve dans le plan, les fenêtres, les autels et de nombreux détails architecturaux. Santini a créé un espace où géométrie, lumière et spiritualité se répondent. En 1994, le sanctuaire fut inscrit sur la Liste du patrimoine mondial de l’UNESCO comme exemple exceptionnel du gothique baroque et concept architectural original. Le lieu conserve sa fonction religieuse et accueille pèlerins, passionnés d’architecture et visiteurs du monde entier. La visite mène de la porte d’entrée à travers le cloître jusqu’à l’espace central de l’église. Les visites guidées racontent la vie du saint et le langage symbolique de Santini. Zelená hora n’est pas seulement une silhouette spectaculaire au-dessus de la ville : c’est une rencontre soigneusement pensée entre foi, mathématiques, lumière et art."
  },
  "it": {
    "locale": "it_IT",
    "title": "Zelená hora – la chiesa di pellegrinaggio di San Giovanni Nepomuceno di Santini | Europe Explorer",
    "description": "Scopri la chiesa di pellegrinaggio di San Giovanni Nepomuceno a Zelená hora, vicino a Žďár nad Sázavou, sito UNESCO e capolavoro del gotico barocco.",
    "kicker": "Una stella UNESCO sopra la Vysočina",
    "lead": "Su una collina sopra Žďár nad Sázavou sorge un edificio che sembra sfidare le regole consuete dell’architettura. La chiesa di Santini unisce ispirazione gotica, dinamismo barocco e una simbologia ricercata.",
    "support": "Esplora il complesso di pellegrinaggio, la sua architettura, i simboli e le informazioni per la visita sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "La stella a cinque punte diventata una meraviglia architettonica",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa è stata iscritta nella Lista del Patrimonio Mondiale UNESCO nel 1994 come opera eccezionale del gotico barocco.",
    "imageAlt": "Chiesa di pellegrinaggio di San Giovanni Nepomuceno a Zelená hora, vicino a Žďár nad Sázavou.",
    "back": "Torna in Cechia",
    "story": "Zelená hora, la Collina Verde sopra Žďár nad Sázavou, custodisce uno degli edifici più straordinari del barocco ceco. La chiesa di pellegrinaggio di San Giovanni Nepomuceno fu costruita tra il 1719 e il 1727 su progetto di Jan Blažej Santini-Aichel, architetto capace di fondere l’espressione barocca con le forme gotiche. L’iniziativa fu del cistercense Václav Vejmluva, abate del monastero vicino e grande devoto di San Giovanni Nepomuceno. La chiesa presenta una pianta a stella a cinque punte ed è circondata da un chiostro circolare con cinque porte e cinque cappelle. Il numero cinque richiama la leggenda delle cinque stelle che, secondo la tradizione, apparvero sopra il luogo in cui fu ritrovato il corpo del santo nella Moldava. Questa simbologia si ritrova nella pianta, nelle finestre, negli altari e in molti dettagli architettonici. Santini creò uno spazio in cui geometria, luce e significato spirituale si completano. Nel 1994 il santuario è entrato nella Lista del Patrimonio Mondiale UNESCO come esempio eccezionale di gotico barocco e di concezione architettonica originale. Il complesso conserva la sua funzione religiosa e continua ad attirare pellegrini, appassionati di architettura e visitatori da tutto il mondo. Il percorso conduce dal portale d’ingresso attraverso il chiostro fino allo spazio centrale della chiesa. Le visite guidate raccontano la storia del santo e il linguaggio simbolico di Santini. Zelená hora è molto più di una sagoma suggestiva sopra la città: è un incontro studiato tra fede, matematica, luce e arte."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Zelená hora – Santini’s bedevaartskerk van Sint-Jan Nepomucenus | Europe Explorer",
    "description": "Ontdek de bedevaartskerk van Sint-Jan Nepomucenus op Zelená hora bij Žďár nad Sázavou, UNESCO-werelderfgoed en meesterwerk van de barokgotiek.",
    "kicker": "Een UNESCO-ster boven de Vysočina",
    "lead": "Op een heuvel boven Žďár nad Sázavou staat een gebouw dat de gewone regels van de architectuur lijkt te tarten. Santini’s bedevaartskerk verenigt gotische inspiratie, barokke dynamiek en een doordachte symboliek.",
    "support": "Ontdek het bedevaartcomplex, de architectuur, de symboliek en bezoekersinformatie op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "De vijfpuntige ster als architectonisch wonder",
    "factLabel": "Wist je dat?",
    "fact": "De kerk werd in 1994 opgenomen op de UNESCO-Werelderfgoedlijst als uitzonderlijk werk van de barokgotiek.",
    "imageAlt": "Bedevaartskerk van Sint-Jan Nepomucenus op Zelená hora bij Žďár nad Sázavou.",
    "back": "Terug naar Tsjechië",
    "story": "Zelená hora, de Groene Heuvel boven Žďár nad Sázavou, herbergt een van de bijzonderste gebouwen van de Tsjechische barok. De bedevaartskerk van Sint-Jan Nepomucenus werd tussen 1719 en 1727 gebouwd naar een ontwerp van Jan Blažej Santini-Aichel, een architect die barokke expressie met gotische vormen wist te verenigen. Het initiatief kwam van abt Václav Vejmluva van het nabijgelegen cisterciënzerklooster, een groot vereerder van Sint-Jan Nepomucenus. De kerk heeft de plattegrond van een vijfpuntige ster en wordt omringd door een ronde kloostergang met vijf poorten en vijf kapellen. Het getal vijf verwijst naar de legende van de vijf sterren die volgens de overlevering verschenen boven de plek waar het lichaam van de heilige in de Moldau werd gevonden. Deze symboliek komt terug in de plattegrond, ramen, altaren en talrijke architectonische details. Santini ontwierp een ruimte waarin geometrie, licht en spiritualiteit elkaar versterken. In 1994 werd het bedevaartsoord op de UNESCO-Werelderfgoedlijst geplaatst als uitzonderlijk voorbeeld van barokgotiek en een origineel architectonisch concept. Het complex heeft zijn religieuze functie behouden en trekt pelgrims, architectuurliefhebbers en bezoekers uit de hele wereld. De bezoekersroute loopt vanaf de toegangspoort door de kloostergang naar de centrale kerkruimte. Rondleidingen vertellen over de heilige en de symbolische taal van Santini. Zelená hora is veel meer dan een opvallend silhouet boven de stad: het is een zorgvuldig samengaan van geloof, wiskunde, licht en kunst."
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
    { '@type': 'ListItem', position: 3, name: 'Zelená hora', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Zelená hora', alternateName: ['Grünberg'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.5802, longitude: 15.942058 } },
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Zelená hora</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Zelená hora</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="663" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, 'cz-zelena-hora')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
