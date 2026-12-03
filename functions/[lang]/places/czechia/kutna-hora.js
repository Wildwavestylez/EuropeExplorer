import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kutna-hora'
const NAME = 'Kutná Hora'
const CENTER = { lat: '49.9489', lon: '15.2683', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Exterior_of_the_Church_of_Saint_Barbara_%28Kutn%C3%A1_Hora%29.JPG/1280px-Exterior_of_the_Church_of_Saint_Barbara_%28Kutn%C3%A1_Hora%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Exterior_of_the_Church_of_Saint_Barbara_(Kutná_Hora).JPG',
  author: 'Interfase',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Středočeský kraj', de: 'Mittelböhmische Region', en: 'Central Bohemian Region',
  es: 'Región de Bohemia Central', fr: 'Région de Bohême centrale',
  it: 'Regione della Boemia centrale', nl: 'Midden-Boheemse Regio'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Kutná Hora – stříbrné královské město a památka UNESCO | Europe Explorer',
    description: 'Poznejte Kutnou Horu: chrám sv. Barbory, Vlašský dvůr, středověké stříbrné doly a katedrálu v Sedlci. Historické město zapsané na seznamu UNESCO.',
    kicker: 'Královské město, jehož bohatství vyrostlo ze stříbra',
    lead: 'Kutná Hora patřila ve středověku k nejbohatším městům českého království. Stříbro z okolních dolů pomáhalo financovat panovnickou moc a proměnilo město v mimořádné centrum obchodu, mincovnictví i gotického umění. Její příběh dodnes čteme v chrámu sv. Barbory, Vlašském dvoře i v uličkách, které se zvedají nad někdejšími štolami.',
    support: 'Mapa vás zavede k hlavním památkám historického centra i do Sedlce, kde stojí druhá mimořádná součást kutnohorského dědictví UNESCO.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Stříbro, královská moc a město dvou gotických dominant',
    story: 'Dějiny Kutné Hory jsou od konce 13. století spojené s bohatými žilami stříbrné rudy. Z hornických osad vyrostlo město, jehož význam rychle soupeřil s Prahou. Roku 1300 vydal Václav II. horní zákoník Ius regale montanorum a zároveň zahájil měnovou reformu. Ve Vlašském dvoře se soustředila královská správa dolů i mincovna, v níž se razily pražské groše – mince, které se staly jedním ze symbolů hospodářské síly českého státu. Bohatství města umožnilo vznik velkolepých staveb. Chrám sv. Barbory, zasvěcený patronce horníků, se začal budovat na konci 14. století a jeho stavba pokračovala po několik generací. Jeho pozdně gotická architektura a výzdoba připomínají nejen náboženský život, ale i sebevědomí hornického města. Přibližně kilometr a půl severovýchodně leží Sedlec, kde už roku 1142 vznikl první cisterciácký klášter v českých zemích. Klášterní kostel Nanebevzetí Panny Marie a sv. Jana Křtitele byl později přestavěn v osobitém barokně gotickém stylu Jana Blažeje Santiniho. Historické centrum Kutné Hory, chrám sv. Barbory a katedrála v Sedlci byly roku 1995 zapsány na Seznam světového dědictví UNESCO. Nejde o jedinou izolovanou památku, ale o celek, v němž se zachovala urbanistická struktura středověkého horního města i jeho mimořádné architektonické dominanty.',
    factLabel: 'Věděli jste?',
    fact: 'Pražský groš se razil ve Vlašském dvoře od měnové reformy Václava II. roku 1300. Díky vysokému obsahu stříbra se stal významnou měnou ve střední Evropě.',
    imageAlt: 'Vnější pohled na gotický chrám svaté Barbory v Kutné Hoře',
    back: 'Zpět na Středočeský kraj'
  },
  de: {
    locale: 'de_DE',
    title: 'Kutná Hora – die Silberstadt und UNESCO-Welterbe | Europe Explorer',
    description: 'Entdecken Sie Kutná Hora mit der Barbarakirche, dem Italienischen Hof, der mittelalterlichen Silbergeschichte und dem Dom in Sedlec.',
    kicker: 'Eine Königsstadt, deren Reichtum aus Silber entstand',
    lead: 'Im Mittelalter gehörte Kutná Hora zu den reichsten Städten des böhmischen Königreichs. Das Silber aus den umliegenden Bergwerken stärkte die Krone und machte die Stadt zu einem Zentrum des Handels, der Münzprägung und der Gotik.',
    support: 'Die Karte führt zu den wichtigsten Sehenswürdigkeiten der Altstadt und nach Sedlec, wo ein weiterer bedeutender Teil des UNESCO-Erbes liegt.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Silber, königliche Macht und zwei gotische Wahrzeichen',
    story: 'Seit dem Ende des 13. Jahrhunderts ist die Geschichte von Kutná Hora eng mit den reichen Silberadern der Region verbunden. Aus Bergbausiedlungen entwickelte sich eine Stadt, deren Bedeutung bald mit Prag konkurrierte. Im Jahr 1300 erließ König Wenzel II. das Bergrecht Ius regale montanorum und leitete zugleich eine Münzreform ein. Im Italienischen Hof befanden sich die königliche Bergbauverwaltung und die Münzstätte, in der die berühmten Prager Groschen geprägt wurden. Der Wohlstand ermöglichte außergewöhnliche Bauwerke. Die dem Schutzpatronin der Bergleute gewidmete Barbarakirche entstand ab dem Ende des 14. Jahrhunderts und wurde über mehrere Generationen hinweg gebaut. Ihre spätgotische Architektur erzählt auch vom Selbstbewusstsein der Bergbaustadt. Rund anderthalb Kilometer nordöstlich liegt Sedlec. Dort wurde 1142 das erste Zisterzienserkloster der böhmischen Länder gegründet. Die Klosterkirche Mariä Himmelfahrt und Johannes des Täufers erhielt später durch Jan Blažej Santini ihre besondere barockgotische Gestalt. Das historische Zentrum von Kutná Hora, die Barbarakirche und die Kathedrale in Sedlec wurden 1995 in die UNESCO-Welterbeliste aufgenommen. Gemeinsam bewahren sie die Struktur einer mittelalterlichen Bergbaustadt und ihre herausragenden Bauwerke.',
    factLabel: 'Schon gewusst?',
    fact: 'Im Italienischen Hof begann 1300 unter Wenzel II. die Prägung des Prager Groschens. Die silberreiche Münze wurde zu einem wichtigen Zahlungsmittel in Mitteleuropa.',
    imageAlt: 'Außenansicht der gotischen Barbarakirche in Kutná Hora',
    back: 'Zurück zur Mittelböhmischen Region'
  },
  en: {
    locale: 'en_US',
    title: 'Kutná Hora – the silver royal town and UNESCO World Heritage | Europe Explorer',
    description: 'Explore Kutná Hora: St Barbara’s Church, the Italian Court, medieval silver mining and the cathedral at Sedlec in this UNESCO-listed town.',
    kicker: 'A royal town whose fortunes were built on silver',
    lead: 'In the Middle Ages, Kutná Hora was one of the wealthiest towns in the Bohemian Kingdom. Silver from nearby mines helped finance royal power and made the town a centre of trade, coinage and Gothic art. Its story remains visible in St Barbara’s Church, the Italian Court and streets shaped by centuries of mining.',
    support: 'The map guides you through the historic centre and out to Sedlec, home to another outstanding part of Kutná Hora’s UNESCO heritage.',
    cta: 'Explore on the map',
    storyTitle: 'Silver, royal power and two Gothic landmarks',
    story: 'Since the late thirteenth century, Kutná Hora’s history has been inseparable from the rich silver veins found in the surrounding hills. Mining settlements grew into a town whose importance soon rivalled Prague. In 1300, King Wenceslas II issued the mining code known as Ius regale montanorum and introduced a major coinage reform. The Italian Court became the centre of royal mining administration and the mint where the famous Prague groschen were struck. This wealth funded remarkable architecture. Construction of St Barbara’s Church, dedicated to the patron saint of miners, began at the end of the fourteenth century and continued across generations. Its Late Gothic design and decoration reflect both religious devotion and the confidence of a prosperous mining community. About 1.5 kilometres to the north-east lies Sedlec, where the first Cistercian monastery in the Czech lands was founded in 1142. Its Church of the Assumption of Our Lady and Saint John the Baptist was later reshaped in the distinctive Baroque Gothic style by Jan Blažej Santini. In 1995, the historic centre of Kutná Hora, St Barbara’s Church and the Cathedral of Our Lady at Sedlec were inscribed on the UNESCO World Heritage List. Together they preserve the urban structure of a medieval mining town and some of its most influential architectural monuments.',
    factLabel: 'Did you know?',
    fact: 'The Italian Court became the mint for the Prague groschen after Wenceslas II’s coinage reform in 1300. The silver-rich coin circulated widely across Central Europe.',
    imageAlt: 'Exterior view of the Gothic Church of Saint Barbara in Kutná Hora',
    back: 'Back to the Central Bohemian Region'
  },
  es: {
    locale: 'es_ES',
    title: 'Kutná Hora – la ciudad real de la plata y Patrimonio UNESCO | Europe Explorer',
    description: 'Descubre Kutná Hora: la iglesia de Santa Bárbara, la Corte Italiana, las minas medievales de plata y la catedral de Sedlec.',
    kicker: 'Una ciudad real cuya riqueza nació de la plata',
    lead: 'En la Edad Media, Kutná Hora fue una de las ciudades más ricas del Reino de Bohemia. La plata de sus minas fortaleció a la corona y convirtió la ciudad en un centro de comercio, acuñación de moneda y arte gótico.',
    support: 'El mapa conecta los principales monumentos del centro histórico con Sedlec, donde se encuentra otra parte esencial del patrimonio UNESCO.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Plata, poder real y dos grandes monumentos góticos',
    story: 'Desde finales del siglo XIII, la historia de Kutná Hora está ligada a los ricos filones de plata de sus alrededores. Los asentamientos mineros crecieron hasta convertirse en una ciudad cuya importancia pronto rivalizó con Praga. En 1300, el rey Wenceslao II promulgó el código minero Ius regale montanorum e inició una reforma monetaria. La Corte Italiana concentró la administración real de las minas y la ceca donde se acuñaban los famosos groses de Praga. Esta riqueza permitió levantar edificios extraordinarios. La construcción de la iglesia de Santa Bárbara, patrona de los mineros, comenzó a finales del siglo XIV y continuó durante varias generaciones. Su arquitectura gótica tardía refleja tanto la devoción religiosa como el orgullo de una próspera comunidad minera. A unos 1,5 kilómetros al noreste se encuentra Sedlec, donde en 1142 se fundó el primer monasterio cisterciense de las tierras checas. La iglesia de la Asunción de la Virgen María y San Juan Bautista fue transformada más tarde por Jan Blažej Santini en un singular estilo gótico barroco. En 1995, el centro histórico de Kutná Hora, Santa Bárbara y la catedral de Sedlec fueron inscritos en la Lista del Patrimonio Mundial de la UNESCO.',
    factLabel: '¿Sabías que…?',
    fact: 'La Corte Italiana acuñó los groses de Praga tras la reforma monetaria de 1300. Su alto contenido de plata los convirtió en una moneda importante de Europa central.',
    imageAlt: 'Vista exterior de la iglesia gótica de Santa Bárbara en Kutná Hora',
    back: 'Volver a la Región de Bohemia Central'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Kutná Hora – la cité royale de l’argent et patrimoine UNESCO | Europe Explorer',
    description: 'Découvrez Kutná Hora : l’église Sainte-Barbe, la Cour italienne, l’histoire des mines d’argent et la cathédrale de Sedlec.',
    kicker: 'Une ville royale dont la fortune venait de l’argent',
    lead: 'Au Moyen Âge, Kutná Hora fut l’une des villes les plus riches du royaume de Bohême. L’argent extrait des mines voisines renforça le pouvoir royal et fit de la ville un centre du commerce, de la monnaie et de l’art gothique.',
    support: 'La carte relie les monuments du centre historique à Sedlec, où se trouve un autre élément majeur du patrimoine UNESCO.',
    cta: 'Explorer sur la carte',
    storyTitle: 'L’argent, le pouvoir royal et deux chefs-d’œuvre gothiques',
    story: 'Depuis la fin du XIIIe siècle, l’histoire de Kutná Hora est indissociable des riches filons d’argent de la région. Les villages miniers devinrent une ville dont l’importance rivalisa bientôt avec Prague. En 1300, le roi Venceslas II promulgua le code minier Ius regale montanorum et lança une réforme monétaire. La Cour italienne accueillit l’administration royale des mines et l’atelier où furent frappés les célèbres gros de Prague. Cette richesse permit la construction d’édifices remarquables. L’église Sainte-Barbe, dédiée à la patronne des mineurs, fut commencée à la fin du XIVe siècle et construite pendant plusieurs générations. Son architecture gothique tardive témoigne de la foi et de la fierté de la communauté minière. À environ 1,5 kilomètre au nord-est se trouve Sedlec, où fut fondé en 1142 le premier monastère cistercien des pays tchèques. Son église de l’Assomption de la Vierge et de saint Jean-Baptiste fut ensuite transformée par Jan Blažej Santini dans un style gothique baroque singulier. En 1995, le centre historique de Kutná Hora, l’église Sainte-Barbe et la cathédrale de Sedlec furent inscrits au patrimoine mondial de l’UNESCO.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La Cour italienne frappa les gros de Prague après la réforme monétaire de 1300. Leur forte teneur en argent en fit une monnaie importante en Europe centrale.',
    imageAlt: 'Vue extérieure de l’église gothique Sainte-Barbe à Kutná Hora',
    back: 'Retour à la région de Bohême centrale'
  },
  it: {
    locale: 'it_IT',
    title: 'Kutná Hora – la città reale dell’argento e patrimonio UNESCO | Europe Explorer',
    description: 'Scopri Kutná Hora: la chiesa di Santa Barbara, la Corte Italiana, le miniere medievali d’argento e la cattedrale di Sedlec.',
    kicker: 'Una città reale la cui ricchezza nacque dall’argento',
    lead: 'Nel Medioevo Kutná Hora fu una delle città più ricche del Regno di Boemia. L’argento delle miniere vicine rafforzò la corona e trasformò la città in un centro di commercio, coniazione e arte gotica.',
    support: 'La mappa collega i monumenti del centro storico a Sedlec, dove si trova un’altra parte fondamentale del patrimonio UNESCO.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Argento, potere reale e due grandi monumenti gotici',
    story: 'Dalla fine del XIII secolo la storia di Kutná Hora è legata ai ricchi filoni d’argento della regione. Gli insediamenti minerari crebbero fino a diventare una città la cui importanza rivaleggiò presto con Praga. Nel 1300 il re Venceslao II emanò il codice minerario Ius regale montanorum e avviò una riforma monetaria. La Corte Italiana ospitò l’amministrazione reale delle miniere e la zecca in cui venivano coniati i celebri grossi praghesi. Questa ricchezza rese possibili edifici straordinari. La costruzione della chiesa di Santa Barbara, patrona dei minatori, iniziò alla fine del XIV secolo e proseguì per generazioni. La sua architettura tardogotica riflette la fede e l’orgoglio della comunità mineraria. A circa un chilometro e mezzo a nord-est si trova Sedlec, dove nel 1142 fu fondato il primo monastero cistercense delle terre ceche. La chiesa dell’Assunzione di Maria e di San Giovanni Battista fu poi trasformata da Jan Blažej Santini nello speciale stile gotico barocco. Nel 1995 il centro storico di Kutná Hora, la chiesa di Santa Barbara e la cattedrale di Sedlec furono iscritti nella Lista del Patrimonio Mondiale UNESCO.',
    factLabel: 'Lo sapevi?',
    fact: 'Alla Corte Italiana si coniarono i grossi praghesi dopo la riforma monetaria del 1300. Grazie all’argento, divennero una moneta importante nell’Europa centrale.',
    imageAlt: 'Veduta esterna della chiesa gotica di Santa Barbara a Kutná Hora',
    back: 'Torna alla Regione della Boemia centrale'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Kutná Hora – de zilveren koningsstad en UNESCO-werelderfgoed | Europe Explorer',
    description: 'Ontdek Kutná Hora: de Sint-Barbarakerk, het Italiaanse Hof, middeleeuwse zilvermijnen en de kathedraal van Sedlec.',
    kicker: 'Een koningsstad die rijk werd door zilver',
    lead: 'In de middeleeuwen was Kutná Hora een van de rijkste steden van het Boheemse koninkrijk. Het zilver uit de nabijgelegen mijnen versterkte de kroon en maakte de stad tot een centrum van handel, muntslag en gotische kunst.',
    support: 'De kaart verbindt de belangrijkste monumenten van de historische binnenstad met Sedlec, waar een ander belangrijk deel van het UNESCO-erfgoed ligt.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Zilver, koninklijke macht en twee gotische blikvangers',
    story: 'Sinds het einde van de dertiende eeuw is de geschiedenis van Kutná Hora nauw verbonden met de rijke zilveraders in de omgeving. Mijnnederzettingen groeiden uit tot een stad die al snel met Praag kon wedijveren. In 1300 vaardigde koning Wenceslaus II de mijnwet Ius regale montanorum uit en voerde hij een belangrijke munt hervorming door. Het Italiaanse Hof werd het centrum van het koninklijke mijnbestuur en de munt waar de beroemde Praagse groschen werden geslagen. Die rijkdom maakte indrukwekkende gebouwen mogelijk. De bouw van de Sint-Barbarakerk, gewijd aan de beschermheilige van mijnwerkers, begon aan het einde van de veertiende eeuw en duurde meerdere generaties. De laatgotische architectuur weerspiegelt zowel het geloof als het zelfbewustzijn van de welvarende mijnstad. Ongeveer anderhalve kilometer naar het noordoosten ligt Sedlec, waar in 1142 het eerste cisterciënzerklooster in de Tsjechische landen werd gesticht. De kloosterkerk van Maria-Tenhemelopneming en Johannes de Doper kreeg later van Jan Blažej Santini haar bijzondere barokgotische vorm. In 1995 werden het historische centrum van Kutná Hora, de Sint-Barbarakerk en de kathedraal in Sedlec opgenomen op de UNESCO-Werelderfgoedlijst.',
    factLabel: 'Wist je dat?',
    fact: 'In het Italiaanse Hof werden na de munt hervorming van 1300 de Praagse groschen geslagen. Door hun zilvergehalte werden ze een belangrijke munt in Centraal-Europa.',
    imageAlt: 'Buitenzicht op de gotische Sint-Barbarakerk in Kutná Hora',
    back: 'Terug naar de regio Midden-Bohemen'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
  if (!region || !region.route) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, description: t.description, containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] }, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + region.route },
      { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
    ]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:35px clamp(24px,8vw,120px) 48px;background:radial-gradient(ellipse at 75% 35%,#1e3548 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin:0 0 25px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1px;text-transform:uppercase}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb span:last-child{color:#d6dfe4}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,.9fr);gap:clamp(28px,5vw,70px);align-items:center;max-width:1450px;margin:auto}.copy{min-width:0}.kicker{color:#9aabb7;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:650 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.lead{max-width:760px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.map-support{max-width:760px;color:#9eafb9;font-size:14px;line-height:1.75;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:24px}.cta:hover{background:#ffc17d}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;max-height:560px;object-fit:cover;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:30px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:28px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region.route}">← ${escapeHtml(t.back)}</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
