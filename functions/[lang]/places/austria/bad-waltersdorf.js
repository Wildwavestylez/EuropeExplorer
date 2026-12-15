import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-waltersdorf'
const DESTINATION_ID = 'at-bad-waltersdorf'
const CENTER = { lat: '47.169295', lon: '16.006871', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Bad_Waltersdorf%2C_sloup_a_kostel.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Waltersdorf,_sloup_a_kostel.jpg',
  author: 'Aktron',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  width: 4770,
  height: 3178
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Štýrsko',
    title: 'Bad Waltersdorf – římské dědictví a termální prameny Štýrska | Europe Explorer',
    description: 'Poznejte Bad Waltersdorf ve východním Štýrsku: kostel sv. Markéty s pozdně středověkou malbou kola štěstí, římské stopy a příběh termálních lázní.',
    kicker: 'Kde se římské dědictví potkává s termální vodou',
    lead: 'Bad Waltersdorf spojuje staré štýrské sídlo s moderní lázeňskou krajinou. Nad historickým centrem se zvedá barokní kostel sv. Markéty, zatímco příběh dnešního letoviska začal nálezem horké vody při hledání ropy.',
    support: 'Prozkoumejte historické centrum, farní kostel sv. Markéty i okolní krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Bad Waltersdorf na mapě',
    storyTitle: 'Od Walthers-Dorfu k východoštýrským termálům',
    factLabel: 'Věděli jste?', fact: 'V kostele sv. Markéty se dochovala vzácná nástěnná malba kola štěstí z konce 14. století, objevená při restaurátorských pracích v roce 1990.',
    imageAlt: 'Historické centrum Bad Waltersdorfu s farním kostelem sv. Markéty a mariánským sloupem.',
    relatedHeading: 'Pokračujte v objevování Evropy',
    relatedIntro: 'Osm nejbližších dalších destinací podle skutečné vzdálenosti – i za hranicemi států.',
    distance: 'přibližně', back: 'Zpět do Štýrska', tag: 'MAPA OBJEVOVÁNÍ',
    story: 'Bad Waltersdorf leží v mírně zvlněné krajině východního Štýrska, kde se stopy osídlení podle regionálních pramenů vracejí ke Keltům a Římanům. Středověké „Walthers-Dorf“ se rozvíjelo kolem farního kostela a šlechtického sídla Obermayerhofen. Farnost je písemně doložena roku 1170. Kostel svaté Markéty prošel mnoha proměnami a po zničení během vpádu Kuruců v roce 1683 byl v letech 1685–1690 obnoven Domenicem Orsolinem. Barokní interiér ukrývá pozoruhodnou nástěnnou malbu kola štěstí z konce 14. století, objevenou při opravách roku 1990, i sbírku římských kamenů u fary. Novou kapitolu otevřel rok 1975, kdy se při hledání ropy místo ní našla termální voda. Heiltherme zahájila provoz roku 1984 a obec získala lázeňský status v roce 1989. Po otevření rodinného H2O resortu v roce 2005 se někdejší obce Waltersdorf a Sebersdorf spojily v dnešní lázeňskou oblast.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Steiermark',
    title: 'Bad Waltersdorf – römisches Erbe und Thermalwasser in der Oststeiermark | Europe Explorer',
    description: 'Entdecken Sie Bad Waltersdorf: die Pfarrkirche St. Margaretha mit mittelalterlichem Glücksrad, römische Spuren und die Geschichte des Thermenortes.',
    kicker: 'Wo römische Spuren auf Thermalwasser treffen',
    lead: 'Bad Waltersdorf verbindet einen alten oststeirischen Siedlungskern mit einer modernen Thermenlandschaft. Über dem Ortszentrum steht die barocke Pfarrkirche St. Margaretha; der Aufstieg zum Kurort begann mit einem überraschenden Fund bei einer Erdölsuche.',
    support: 'Entdecken Sie den historischen Ortskern, die Pfarrkirche St. Margaretha und die umliegende Landschaft auf der Europe-Explorer-Karte.',
    cta: 'Bad Waltersdorf auf der Karte entdecken',
    storyTitle: 'Vom Walthers-Dorf zum oststeirischen Thermenort',
    factLabel: 'Schon gewusst?', fact: 'In der Pfarrkirche blieb ein seltenes spätmittelalterliches Glücksrad aus dem späten 14. Jahrhundert erhalten, das 1990 bei Restaurierungsarbeiten entdeckt wurde.',
    imageAlt: 'Historischer Ortskern von Bad Waltersdorf mit der Pfarrkirche St. Margaretha und der Mariensäule.',
    relatedHeading: 'Europa weiter entdecken',
    relatedIntro: 'Die acht nächstgelegenen weiteren Ziele nach tatsächlicher Entfernung – auch über Ländergrenzen hinweg.',
    distance: 'ca.', back: 'Zurück in die Steiermark', tag: 'ENTDECKUNGSKARTE',
    story: 'Bad Waltersdorf liegt in der sanft gewellten Landschaft der Oststeiermark. Besiedlungsspuren reichen laut regionalen Quellen bis zu Kelten und Römern zurück. Das mittelalterliche „Walthers-Dorf“ entwickelte sich rund um die Pfarrkirche und den Adelssitz Obermayerhofen; die Pfarre ist 1170 erstmals urkundlich erwähnt. Die dem heiligen Margaretha geweihte Kirche wurde im Lauf der Jahrhunderte mehrfach verändert. Nachdem sie während der Kuruzzeneinfälle 1683 zerstört worden war, baute Domenico Orsolino sie 1685 bis 1690 wieder auf. Im barocken Innenraum blieb ein außergewöhnliches Glücksrad aus dem späten 14. Jahrhundert erhalten, das 1990 bei Restaurierungsarbeiten entdeckt wurde. Neben dem Pfarrhof sind römische Steindenkmäler zu sehen. Eine neue Epoche begann 1975: Bei der Suche nach Erdöl stieß man stattdessen auf Thermalwasser. Die Heiltherme nahm 1984 den Betrieb auf, 1989 erhielt der Ort das Prädikat Bad. Mit der Eröffnung des familienorientierten H2O Hotel-Therme-Resorts 2005 und dem Zusammenschluss von Waltersdorf und Sebersdorf entstand die heutige Thermenregion.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Styria',
    title: 'Bad Waltersdorf – Roman Heritage and Thermal Springs in Styria | Europe Explorer',
    description: 'Explore Bad Waltersdorf in eastern Styria: the church of Saint Margaret and its medieval Wheel of Fortune, Roman traces and the rise of its thermal resorts.',
    kicker: 'Where Roman traces meet thermal waters',
    lead: 'Bad Waltersdorf brings together an old Styrian settlement and a modern spa landscape. The Baroque parish church of Saint Margaret rises above the historic centre, while the resort’s modern story began with an unexpected discovery during oil exploration.',
    support: 'Explore the historic centre, Saint Margaret’s parish church and the surrounding countryside on the Europe Explorer map.',
    cta: 'Explore Bad Waltersdorf on the map',
    storyTitle: 'From Walthers-Dorf to an eastern Styrian spa town',
    factLabel: 'Did you know?', fact: 'The parish church preserves a rare late-14th-century Wheel of Fortune mural, discovered during restoration work in 1990.',
    imageAlt: 'Historic centre of Bad Waltersdorf with Saint Margaret’s parish church and the Marian column.',
    relatedHeading: 'Keep exploring Europe',
    relatedIntro: 'The eight closest other destinations by actual distance, including places across national borders.',
    distance: 'approx.', back: 'Back to Styria', tag: 'DISCOVERY MAP',
    story: 'Bad Waltersdorf lies in the gently rolling countryside of eastern Styria. Regional sources trace settlement here back to Celtic and Roman times. The medieval village known as “Walthers-Dorf” grew around its parish church and the manor of Obermayerhofen; the parish is first recorded in 1170. Dedicated to Saint Margaret, the church was altered several times over the centuries. After its destruction during the Kuruc incursions of 1683, Domenico Orsolino rebuilt it between 1685 and 1690. Its Baroque interior preserves an unusual Wheel of Fortune mural from the late 14th century, uncovered during restoration in 1990. A collection of Roman stone fragments can also be seen beside the rectory. The modern spa chapter began in 1975, when drilling in search of oil found thermal water instead. The Heiltherme opened in 1984 and the municipality received spa status in 1989. The family-oriented H2O resort followed in 2005; the former municipalities of Waltersdorf and Sebersdorf later formed today’s two-therme destination region.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Estiria',
    title: 'Bad Waltersdorf – herencia romana y aguas termales de Estiria | Europe Explorer',
    description: 'Descubre Bad Waltersdorf, en Estiria oriental: la iglesia de santa Margarita y su rueda de la fortuna medieval, vestigios romanos y la historia termal.',
    kicker: 'Donde las huellas romanas se encuentran con las aguas termales',
    lead: 'Bad Waltersdorf combina un antiguo núcleo de población estirio con un moderno paisaje termal. La iglesia barroca de santa Margarita domina el centro histórico; la historia del balneario comenzó con un hallazgo inesperado durante una prospección petrolífera.',
    support: 'Explora el centro histórico, la iglesia de santa Margarita y el paisaje circundante en el mapa de Europe Explorer.',
    cta: 'Explorar Bad Waltersdorf en el mapa',
    storyTitle: 'De Walthers-Dorf a destino termal de Estiria oriental',
    factLabel: '¿Sabías que…?', fact: 'La iglesia conserva una rara pintura mural de la rueda de la fortuna, de finales del siglo XIV, descubierta durante una restauración en 1990.',
    imageAlt: 'Centro histórico de Bad Waltersdorf con la iglesia parroquial de santa Margarita y la columna mariana.',
    relatedHeading: 'Sigue descubriendo Europa',
    relatedIntro: 'Los otros ocho destinos más cercanos según la distancia real, también al otro lado de las fronteras.',
    distance: 'aprox.', back: 'Volver a Estiria', tag: 'MAPA DE DESCUBRIMIENTO',
    story: 'Bad Waltersdorf se encuentra entre las suaves colinas de Estiria oriental. Según las fuentes regionales, los rastros de asentamientos se remontan a los celtas y los romanos. El pueblo medieval llamado «Walthers-Dorf» creció alrededor de la iglesia parroquial y la residencia señorial de Obermayerhofen; la parroquia aparece documentada por primera vez en 1170. La iglesia dedicada a santa Margarita fue transformada varias veces. Tras quedar destruida durante las incursiones de los kurucos en 1683, Domenico Orsolino la reconstruyó entre 1685 y 1690. Su interior barroco conserva una singular pintura de la rueda de la fortuna, de finales del siglo XIV, descubierta durante una restauración en 1990. Junto a la casa parroquial se exhibe una colección de piedras romanas. La etapa termal moderna comenzó en 1975, cuando una perforación en busca de petróleo encontró agua caliente. La Heiltherme abrió en 1984 y el municipio obtuvo la categoría balnearia en 1989. El complejo familiar H2O abrió en 2005 y la unión de Waltersdorf y Sebersdorf dio forma a la actual región de dos termas.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Styrie',
    title: 'Bad Waltersdorf – héritage romain et eaux thermales de Styrie | Europe Explorer',
    description: 'Découvrez Bad Waltersdorf en Styrie orientale : l’église Sainte-Marguerite et sa roue de la Fortune médiévale, les traces romaines et l’histoire thermale.',
    kicker: 'Là où les traces romaines rencontrent les eaux thermales',
    lead: 'Bad Waltersdorf associe un ancien village styrien à un paysage thermal contemporain. L’église baroque Sainte-Marguerite domine le centre historique ; l’histoire moderne de la station a commencé par une découverte inattendue lors d’une recherche de pétrole.',
    support: 'Explorez le centre historique, l’église paroissiale Sainte-Marguerite et la campagne environnante sur la carte Europe Explorer.',
    cta: 'Explorer Bad Waltersdorf sur la carte',
    storyTitle: 'De Walthers-Dorf à une station thermale de Styrie orientale',
    factLabel: 'Le saviez-vous ?', fact: 'L’église conserve une rare fresque de la roue de la Fortune datant de la fin du XIVe siècle, découverte lors de travaux de restauration en 1990.',
    imageAlt: 'Centre historique de Bad Waltersdorf avec l’église paroissiale Sainte-Marguerite et la colonne mariale.',
    relatedHeading: 'Continuez à explorer l’Europe',
    relatedIntro: 'Les huit autres destinations les plus proches à vol d’oiseau, y compris au-delà des frontières.',
    distance: 'env.', back: 'Retour en Styrie', tag: 'CARTE DE DÉCOUVERTE',
    story: 'Bad Waltersdorf se situe dans les collines douces de la Styrie orientale. Selon les sources régionales, les traces d’occupation remontent aux Celtes et aux Romains. Le village médiéval de « Walthers-Dorf » s’est développé autour de l’église paroissiale et du domaine seigneurial d’Obermayerhofen ; la paroisse est mentionnée pour la première fois en 1170. Dédiée à sainte Marguerite, l’église a connu plusieurs transformations. Détruite lors des incursions des Kurucs en 1683, elle fut reconstruite par Domenico Orsolino entre 1685 et 1690. Son intérieur baroque abrite une fresque exceptionnelle de la roue de la Fortune, datant de la fin du XIVe siècle et découverte en 1990 pendant une restauration. Une collection de pierres romaines se trouve près du presbytère. Le chapitre thermal moderne commence en 1975, lorsqu’un forage destiné au pétrole révèle de l’eau chaude. La Heiltherme ouvre en 1984 et la commune obtient le statut de station thermale en 1989. Le complexe familial H2O suit en 2005 ; la réunion des anciennes communes de Waltersdorf et Sebersdorf donne naissance à l’actuelle région des deux thermes.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Stiria',
    title: 'Bad Waltersdorf – eredità romana e acque termali in Stiria | Europe Explorer',
    description: 'Scopri Bad Waltersdorf nella Stiria orientale: la chiesa di santa Margherita con la ruota della fortuna medievale, le tracce romane e la storia termale.',
    kicker: 'Dove le tracce romane incontrano le acque termali',
    lead: 'Bad Waltersdorf unisce un antico insediamento stiriano a un moderno paesaggio termale. La chiesa barocca di santa Margherita domina il centro storico; la storia della località termale iniziò con una scoperta inattesa durante una ricerca petrolifera.',
    support: 'Esplora il centro storico, la chiesa parrocchiale di santa Margherita e la campagna circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora Bad Waltersdorf sulla mappa',
    storyTitle: 'Da Walthers-Dorf a località termale della Stiria orientale',
    factLabel: 'Lo sapevi?', fact: 'La chiesa conserva un raro affresco della ruota della fortuna, risalente alla fine del XIV secolo e scoperto durante i restauri del 1990.',
    imageAlt: 'Centro storico di Bad Waltersdorf con la chiesa parrocchiale di santa Margherita e la colonna mariana.',
    relatedHeading: 'Continua a esplorare l’Europa',
    relatedIntro: 'Le altre otto destinazioni più vicine in base alla distanza reale, anche oltre i confini nazionali.',
    distance: 'circa', back: 'Torna in Stiria', tag: 'MAPPA DI SCOPERTA',
    story: 'Bad Waltersdorf si trova tra le dolci colline della Stiria orientale. Secondo le fonti regionali, le tracce di insediamenti risalgono ai Celti e ai Romani. Il villaggio medievale chiamato «Walthers-Dorf» si sviluppò intorno alla chiesa parrocchiale e alla residenza signorile di Obermayerhofen; la parrocchia è documentata per la prima volta nel 1170. La chiesa dedicata a santa Margherita subì diverse trasformazioni. Distrutta durante le incursioni dei Kuruci nel 1683, fu ricostruita da Domenico Orsolino tra il 1685 e il 1690. L’interno barocco conserva un raro affresco della ruota della fortuna, della fine del XIV secolo, scoperto durante i restauri del 1990. Accanto alla canonica si trova una raccolta di pietre romane. La storia termale moderna iniziò nel 1975, quando una trivellazione alla ricerca di petrolio trovò invece acqua calda. La Heiltherme aprì nel 1984 e il comune ottenne lo status termale nel 1989. Nel 2005 seguì il resort familiare H2O; l’unione delle ex municipalità di Waltersdorf e Sebersdorf diede forma all’attuale regione delle due terme.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Stiermarken',
    title: 'Bad Waltersdorf – Romeins erfgoed en thermale bronnen in Stiermarken | Europe Explorer',
    description: 'Ontdek Bad Waltersdorf in Oost-Stiermarken: de Sint-Margarethakerk met haar middeleeuwse rad van fortuin, Romeinse sporen en de geschiedenis van het kuuroord.',
    kicker: 'Waar Romeinse sporen en thermaal water samenkomen',
    lead: 'Bad Waltersdorf verbindt een oude Stiermarkse nederzetting met een modern thermenlandschap. De barokke Sint-Margarethakerk torent boven het historische centrum uit; het kuuroordverhaal begon met een onverwachte vondst bij een zoektocht naar olie.',
    support: 'Ontdek het historische centrum, de parochiekerk van Sint-Margaretha en het omliggende landschap op de Europe Explorer-kaart.',
    cta: 'Ontdek Bad Waltersdorf op de kaart',
    storyTitle: 'Van Walthers-Dorf tot kuuroord in Oost-Stiermarken',
    factLabel: 'Wist je dat?', fact: 'In de kerk bleef een zeldzame laat-14e-eeuwse muurschildering van het rad van fortuin bewaard, ontdekt tijdens restauratiewerk in 1990.',
    imageAlt: 'Historisch centrum van Bad Waltersdorf met de parochiekerk van Sint-Margaretha en de Mariakolom.',
    relatedHeading: 'Ontdek verder in Europa',
    relatedIntro: 'De acht dichtstbijzijnde andere bestemmingen op basis van de werkelijke afstand, ook over landsgrenzen heen.',
    distance: 'ca.', back: 'Terug naar Stiermarken', tag: 'ONTDEKKINGSKAART',
    story: 'Bad Waltersdorf ligt in het zacht glooiende landschap van Oost-Stiermarken. Volgens regionale bronnen gaan bewoningssporen terug tot de Kelten en Romeinen. Het middeleeuwse dorp „Walthers-Dorf” groeide rond de parochiekerk en het adellijke landgoed Obermayerhofen; de parochie wordt voor het eerst vermeld in 1170. De aan Sint-Margaretha gewijde kerk veranderde door de eeuwen heen meerdere keren. Nadat zij tijdens de Kuruc-invallen van 1683 was verwoest, herbouwde Domenico Orsolino haar tussen 1685 en 1690. Het barokke interieur bewaart een bijzondere muurschildering van het rad van fortuin uit de late 14e eeuw, die bij restauratie in 1990 werd ontdekt. Naast de pastorie staat een verzameling Romeinse stenen. Het moderne thermenverhaal begon in 1975, toen een boring naar olie juist warm bronwater aantrof. De Heiltherme opende in 1984 en de gemeente kreeg in 1989 de status van kuuroord. In 2005 volgde het gezinsresort H2O; na de samenvoeging van Waltersdorf en Sebersdorf ontstond de huidige thermenregio.'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Waltersdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Waltersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.169295, longitude: 16.006871 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Waltersdorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Waltersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
