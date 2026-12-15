import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-loipersdorf'
const DESTINATION_ID = 'at-bad-loipersdorf'
const CENTER = { lat: '47.012922', lon: '16.101151', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Bad_Loipersdorf_-_Therme.JPG/3840px-Bad_Loipersdorf_-_Therme.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Loipersdorf_-_Therme.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 3840,
  "height": 2160
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Bad Loipersdorf – Hundertwasserova architektura a termální krajina východního Štýrska | Europe Explorer",
    "description": "Objevte Bad Loipersdorf ve východním Štýrsku: termální areál navržený Friedensreichem Hundertwasserem, barokní kostel sv. Šebestiána a krajinu kolem řeky Safen.",
    "kicker": "Místo, kde se termální voda proměnila v architektonický sen",
    "lead": "Bad Loipersdorf je známé především díky neobvyklému termálnímu areálu, který Friedensreich Hundertwasser navrhl jako živé umělecké dílo. Barevné fasády, zlaté kopule a zelené střechy tu vyrůstají z mírné krajiny východního Štýrska.",
    "support": "Prozkoumejte Hundertwasserovu architekturu, historické centrum, termální park i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Loipersdorf na mapě",
    "storyTitle": "Od nečekaného pramene k živému uměleckému dílu",
    "factLabel": "Věděli jste?",
    "fact": "Bad Loipersdorf získalo v roce 2001 Evropskou cenu za obnovu vesnice a zároveň bylo uznáno jako lázeňské místo.",
    "imageAlt": "Termální areál Rogner Bad Loipersdorf s barevnými stavbami, zelenými střechami a venkovními bazény.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Bad Loipersdorf leží v mírně zvlněné krajině východního Štýrska, kde údolím protéká řeka Safen. Stopy osídlení sahají až do římské doby: v okolí se dochovaly skupiny římsko-panonských mohyl. Zásadní proměnu však přinesl až geologický průzkum na konci 70. let 20. století. Při hledání ropy narazili vrtaři v hloubce 2 843 metrů na horkou vodu o teplotě kolem sta stupňů. Pramen byl nejprve uzavřen, později se k němu obec vrátila s představou nového lázeňského projektu. Setkání podnikatele Roberta Rognera s umělcem Friedensreichem Hundertwasserem ve Vídni v lednu 1992 dalo projektu osobitou podobu. Vznikl areál s nepravidelnými tvary, barevnými fasádami, zlatými kopulemi a střechami porostlými zelení, který propojuje architekturu, vodu a okolní přírodu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Bad Loipersdorf – Hundertwassers Architektur und Thermenlandschaft in der Oststeiermark | Europe Explorer",
    "description": "Entdecken Sie Bad Loipersdorf in der Oststeiermark: die von Friedensreich Hundertwasser gestaltete Thermenanlage, die barocke Pfarrkirche St. Sebastian und die Safenlandschaft.",
    "kicker": "Wo Thermalwasser zu einem architektonischen Traum wurde",
    "lead": "Bad Loipersdorf ist vor allem für seine außergewöhnliche Thermenanlage bekannt, die Friedensreich Hundertwasser als bewohnbares Gesamtkunstwerk entwarf. Bunte Fassaden, goldene Kuppeln und begrünte Dächer fügen sich in die sanfte Hügellandschaft der Oststeiermark ein.",
    "support": "Entdecken Sie Hundertwassers Architektur, den historischen Ortskern, den Thermenpark und die Landschaft rund um Bad Loipersdorf auf der Europe-Explorer-Karte.",
    "cta": "Bad Loipersdorf auf der Karte entdecken",
    "storyTitle": "Von einer unerwarteten Quelle zum bewohnbaren Kunstwerk",
    "factLabel": "Schon gewusst?",
    "fact": "Bad Loipersdorf erhielt 2001 den Europäischen Dorferneuerungspreis und wurde zugleich offiziell zum Kurort ernannt.",
    "imageAlt": "Die Thermenanlage Rogner Bad Loipersdorf mit farbigen Gebäuden, begrünten Dächern und Außenbecken.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Bad Loipersdorf liegt in der sanft gewellten Oststeiermark am Fluss Safen. Spuren früher Besiedlung reichen bis in die Römerzeit zurück; in der Umgebung sind römerzeitlich-pannonische Hügelgräber erhalten. Die entscheidende Wende kam mit Bohrungen am Ende der 1970er-Jahre. Bei der Suche nach Erdöl stießen die Bohrleute in 2.843 Metern Tiefe auf heißes Wasser von ungefähr hundert Grad. Zunächst wurde die Quelle verschlossen, später griff die Gemeinde die Idee eines Thermenprojekts wieder auf. Eine Begegnung zwischen Robert Rogner und Friedensreich Hundertwasser in Wien im Januar 1992 gab dem Vorhaben seine unverwechselbare Gestalt. Es entstand eine Anlage mit unregelmäßigen Formen, farbigen Fassaden, goldenen Kuppeln und begrünten Dächern – ein Zusammenspiel von Architektur, Wasser und Landschaft."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Bad Loipersdorf – Hundertwasser architecture and thermal landscapes in eastern Styria | Europe Explorer",
    "description": "Discover Bad Loipersdorf in eastern Styria: the thermal complex designed by Friedensreich Hundertwasser, the Baroque parish church of St Sebastian and the quiet Safen valley.",
    "kicker": "Where thermal water inspired an architectural dream",
    "lead": "Bad Loipersdorf is best known for its extraordinary thermal complex, designed by Friedensreich Hundertwasser as a living work of art. Colourful façades, golden domes and green roofs rise from the gentle hills of eastern Styria.",
    "support": "Explore Hundertwasser’s architecture, the historic village, the spa park and the surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Bad Loipersdorf on the map",
    "storyTitle": "From an unexpected spring to a living work of art",
    "factLabel": "Did you know?",
    "fact": "In 2001, Bad Loipersdorf received the European Village Renewal Award and was officially recognised as a spa resort.",
    "imageAlt": "The Rogner Bad Loipersdorf thermal complex, with colourful buildings, green roofs and outdoor pools.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Bad Loipersdorf lies in the rolling countryside of eastern Styria, beside the River Safen. Evidence of settlement reaches back to Roman times, when burial mounds were built in the area. Its modern transformation began with exploratory drilling in the late 1970s. Searching for oil, drillers struck hot water at a depth of 2,843 metres, close to one hundred degrees Celsius. The spring was first sealed, but the municipality later revived the idea of a thermal resort. A meeting in Vienna in January 1992 between entrepreneur Robert Rogner and artist Friedensreich Hundertwasser gave the project its distinctive direction. The resulting complex combines irregular forms, vivid façades, golden domes and planted roofs in a dialogue between architecture, water and landscape."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Bad Loipersdorf – arquitectura de Hundertwasser y paisaje termal en Estiria oriental | Europe Explorer",
    "description": "Descubra Bad Loipersdorf, en Estiria oriental: el complejo termal diseñado por Friedensreich Hundertwasser, la iglesia barroca de San Sebastián y el valle del río Safen.",
    "kicker": "Donde el agua termal inspiró un sueño arquitectónico",
    "lead": "Bad Loipersdorf es conocido sobre todo por su singular complejo termal, concebido por Friedensreich Hundertwasser como una obra de arte habitable. Fachadas de colores, cúpulas doradas y tejados verdes se integran en las suaves colinas de Estiria oriental.",
    "support": "Explore la arquitectura de Hundertwasser, el centro histórico, el parque termal y el paisaje de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Loipersdorf en el mapa",
    "storyTitle": "De un manantial inesperado a una obra de arte habitable",
    "factLabel": "¿Sabía que…?",
    "fact": "En 2001, Bad Loipersdorf recibió el Premio Europeo de Renovación Rural y fue reconocida oficialmente como localidad balnearia.",
    "imageAlt": "El complejo termal Rogner Bad Loipersdorf, con edificios coloridos, tejados verdes y piscinas al aire libre.",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Bad Loipersdorf se encuentra en las suaves colinas de Estiria oriental, junto al río Safen. Las huellas de ocupación se remontan a la época romana: en los alrededores se conservan túmulos romano-panónicos. La transformación decisiva llegó con unas perforaciones realizadas a finales de los años setenta. Mientras buscaban petróleo, los operarios encontraron agua caliente a 2.843 metros de profundidad, cerca de los cien grados. El manantial fue sellado, pero más tarde el municipio recuperó la idea de desarrollar un balneario. Un encuentro en Viena, en enero de 1992, entre Robert Rogner y Friedensreich Hundertwasser dio al proyecto su carácter singular. El resultado fue un conjunto de formas irregulares, fachadas de colores, cúpulas doradas y cubiertas ajardinadas, en diálogo con el agua y el paisaje."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Bad Loipersdorf – architecture de Hundertwasser et paysages thermaux en Styrie orientale | Europe Explorer",
    "description": "Découvrez Bad Loipersdorf, en Styrie orientale : le complexe thermal conçu par Friedensreich Hundertwasser, l’église baroque Saint-Sébastien et la vallée de la Safen.",
    "kicker": "Quand une source thermale inspire un rêve architectural",
    "lead": "Bad Loipersdorf est surtout connu pour son étonnant complexe thermal, conçu par Friedensreich Hundertwasser comme une œuvre d’art habitable. Façades colorées, coupoles dorées et toits végétalisés s’inscrivent dans les collines douces de la Styrie orientale.",
    "support": "Explorez l’architecture de Hundertwasser, le vieux village, le parc thermal et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Bad Loipersdorf sur la carte",
    "storyTitle": "D’une source inattendue à une œuvre d’art habitable",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 2001, Bad Loipersdorf a reçu le Prix européen du renouveau rural et a été officiellement reconnue comme station thermale.",
    "imageAlt": "Le complexe thermal Rogner Bad Loipersdorf, avec ses bâtiments colorés, ses toits végétalisés et ses bassins extérieurs.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Bad Loipersdorf se situe dans les collines douces de la Styrie orientale, près de la Safen. Les traces d’occupation remontent à l’époque romaine : des tumulus romano-pannoniens subsistent dans les environs. La transformation du village est toutefois récente. À la fin des années 1970, des forages destinés à rechercher du pétrole rencontrèrent de l’eau proche de cent degrés, à 2 843 mètres de profondeur. La source fut d’abord condamnée, avant que la commune ne reprenne l’idée d’un projet thermal. Une rencontre à Vienne, en janvier 1992, entre Robert Rogner et Friedensreich Hundertwasser donna au projet son identité singulière. Le complexe associe formes irrégulières, façades éclatantes, coupoles dorées et toitures végétalisées, dans un dialogue entre architecture, eau et nature."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Bad Loipersdorf – architettura di Hundertwasser e paesaggi termali nella Stiria orientale | Europe Explorer",
    "description": "Scopri Bad Loipersdorf, nella Stiria orientale: il complesso termale progettato da Friedensreich Hundertwasser, la chiesa barocca di San Sebastiano e la valle della Safen.",
    "kicker": "Dove l’acqua termale ha ispirato un sogno architettonico",
    "lead": "Bad Loipersdorf è conosciuta soprattutto per il suo straordinario complesso termale, progettato da Friedensreich Hundertwasser come un’opera d’arte abitabile. Facciate colorate, cupole dorate e tetti verdi si inseriscono nelle dolci colline della Stiria orientale.",
    "support": "Esplora l’architettura di Hundertwasser, il centro storico, il parco termale e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Bad Loipersdorf sulla mappa",
    "storyTitle": "Da una sorgente inattesa a un’opera d’arte abitabile",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2001 Bad Loipersdorf ha ricevuto il Premio europeo per il rinnovamento dei villaggi ed è stata riconosciuta come località termale.",
    "imageAlt": "Il complesso termale Rogner Bad Loipersdorf, con edifici colorati, tetti verdi e piscine all’aperto.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini nazionali.",
    "distance": "circa",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Bad Loipersdorf si trova tra le dolci colline della Stiria orientale, vicino al fiume Safen. Le tracce dell’insediamento risalgono all’epoca romana: nei dintorni si conservano tumuli romano-pannonici. La trasformazione decisiva arrivò con le perforazioni esplorative alla fine degli anni Settanta. Durante la ricerca di petrolio, a 2.843 metri di profondità fu trovata acqua calda vicina ai cento gradi. La sorgente venne inizialmente sigillata, ma in seguito il comune riprese l’idea di realizzare un centro termale. Un incontro a Vienna, nel gennaio 1992, tra Robert Rogner e Friedensreich Hundertwasser diede al progetto la sua identità. Nacque così un complesso di forme irregolari, facciate vivaci, cupole dorate e tetti verdi, in dialogo con l’acqua e il paesaggio."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Bad Loipersdorf – Hundertwasser-architectuur en thermenlandschap in Oost-Stiermarken | Europe Explorer",
    "description": "Ontdek Bad Loipersdorf in Oost-Stiermarken: het thermencomplex van Friedensreich Hundertwasser, de barokke Sint-Sebastiaankerk en het rustige dal van de Safen.",
    "kicker": "Waar thermaal water een architectonische droom inspireerde",
    "lead": "Bad Loipersdorf is vooral bekend om zijn bijzondere thermencomplex, dat Friedensreich Hundertwasser ontwierp als een bewoonbaar kunstwerk. Kleurrijke gevels, gouden koepels en groene daken liggen ingebed in de glooiende heuvels van Oost-Stiermarken.",
    "support": "Ontdek Hundertwassers architectuur, de historische dorpskern, het thermenpark en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Loipersdorf op de kaart",
    "storyTitle": "Van een onverwachte bron tot een bewoonbaar kunstwerk",
    "factLabel": "Wist je dat?",
    "fact": "Bad Loipersdorf ontving in 2001 de Europese Dorpsvernieuwingsprijs en werd datzelfde jaar officieel als kuuroord erkend.",
    "imageAlt": "Het thermencomplex Rogner Bad Loipersdorf met kleurrijke gebouwen, groene daken en buitenbaden.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Bad Loipersdorf ligt in het zacht glooiende landschap van Oost-Stiermarken, bij de rivier de Safen. Bewoningssporen gaan terug tot de Romeinse tijd: in de omgeving zijn Romeins-Pannonische grafheuvels bewaard gebleven. De grote verandering kwam bij proefboringen aan het einde van de jaren zeventig. Op zoek naar olie stuitten arbeiders op 2.843 meter diepte op water van bijna honderd graden. De bron werd eerst afgesloten, maar later pakte de gemeente het idee van een thermenproject weer op. Een ontmoeting in Wenen in januari 1992 tussen Robert Rogner en Friedensreich Hundertwasser gaf het plan zijn bijzondere vorm. Zo ontstond een complex met onregelmatige vormen, kleurrijke gevels, gouden koepels en groene daken: een samensmelting van architectuur, water en landschap."
  }
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Loipersdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Loipersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.01454, longitude: 16.10165 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Loipersdorf', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Loipersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
