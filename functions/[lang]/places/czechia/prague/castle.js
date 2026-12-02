import { pragueBreadcrumb, pragueBreadcrumbSchema, pragueRelated } from '../../../../_lib/prague-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prague/castle'
const NAME = { cs: 'Pražský hrad', de: 'Prager Burg', en: 'Prague Castle', es: 'Castillo de Praga', fr: 'Château de Prague', it: 'Castello di Praga', nl: 'Praagse Burcht' }
const CENTER = { lat: '50.0909', lon: '14.4005', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Panoramic_view_of_St._Vitus_Cathedral_and_Prague_Castle_grounds.jpg/1280px-Panoramic_view_of_St._Vitus_Cathedral_and_Prague_Castle_grounds.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Panoramic_view_of_St._Vitus_Cathedral_and_Prague_Castle_grounds.jpg',
  author: 'Mattsjc',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Pražský hrad – tisíc let českých dějin nad Vltavou | Europe Explorer',
    description: 'Objevte Pražský hrad, katedrálu sv. Víta, Starý královský palác, baziliku sv. Jiří i Zlatou uličku. Poznejte příběh sídla českých panovníků a prezidentů.',
    kicker: 'Tisíc let moci, víry a české státnosti',
    lead: 'Na hradním návrší nad Vltavou se po více než tisíc let utvářely české dějiny. Pražský hrad není jediná stavba, ale rozsáhlý svět nádvoří, paláců, kostelů, zahrad a zákoutí, v němž se potkává románská minulost s gotickou monumentalitou i moderní architekturou.',
    support: 'Další hradní památky, nádvoří a zajímavá místa v okolí můžete prozkoumat na mapě Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od raně středověkého hradiště k sídlu prezidentů',
    story: 'Pražský hrad se podle archeologických výzkumů začal formovat kolem roku 880, kdy si kníže Bořivoj z rodu Přemyslovců zvolil návrší nad Vltavou za své sídlo. První zděnou stavbou byl kostel Panny Marie; v první polovině 10. století přibyly kostely sv. Jiří a sv. Víta. Hrad se postupně stal centrem knížecí a královské moci i významným církevním a kulturním místem. Za Karla IV. se ve 14. století proměnil v císařskou rezidenci a roku 1344 začala vyrůstat gotická katedrála sv. Víta. Její stavbu přerušily husitské války a dokončena byla až roku 1929. Pozdně gotickou podobu královskému paláci vtiskl za Jagellonců architekt Benedikt Ried, jehož mistrovským dílem je Vladislavský sál. Zlatá ulička vznikla na konci 15. století při budování severního opevnění; její drobné domky obývali hradní střelci, řemeslníci i zlatníci. Po vzniku Československa v roce 1918 se Hrad znovu stal sídlem hlavy státu a jeho podobu ovlivnil slovinský architekt Jože Plečnik. Dodnes tu vedle sebe stojí živé centrum státní reprezentace a jedinečný soubor památek, které vyprávějí příběh českých zemí.',
    factLabel: 'Věděli jste?',
    fact: 'Katedrála sv. Víta se stavěla po staletí: gotická výstavba začala roku 1344 a slavnostní vysvěcení dokončeného chrámu proběhlo v roce 1929.',
    imageAlt: 'Panoramatický pohled na katedrálu svatého Víta a nádvoří Pražského hradu',
    back: 'Zpět na Prahu'
  },
  de: {
    locale: 'de_DE',
    title: 'Prager Burg – tausend Jahre böhmische Geschichte über der Moldau | Europe Explorer',
    description: 'Entdecken Sie die Prager Burg mit Veitsdom, Altem Königspalast, Georgsbasilika und Goldenem Gässchen – den historischen Sitz böhmischer Herrscher und tschechischer Präsidenten.',
    kicker: 'Tausend Jahre Macht, Glaube und böhmische Staatlichkeit',
    lead: 'Auf dem Burgberg über der Moldau wurde mehr als tausend Jahre lang böhmische Geschichte geschrieben. Die Prager Burg ist kein einzelnes Gebäude, sondern eine weitläufige Welt aus Höfen, Palästen, Kirchen, Gärten und stillen Winkeln, in der romanische Spuren, gotische Größe und moderne Architektur zusammentreffen.',
    support: 'Weitere Burgdenkmäler, Höfe und interessante Orte in der Umgebung können Sie auf der Europe-Explorer-Karte entdecken.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der frühmittelalterlichen Burgstätte zum Sitz der Präsidenten',
    story: 'Archäologischen Forschungen zufolge entstand die Prager Burg um das Jahr 880, als Fürst Bořivoj aus dem Geschlecht der Přemysliden den Hügel über der Moldau zu seinem Sitz machte. Das erste gemauerte Gebäude war die Marienkirche; in der ersten Hälfte des 10. Jahrhunderts kamen die Kirchen des heiligen Georg und des heiligen Veit hinzu. Nach und nach wurde die Burg zum Zentrum fürstlicher und königlicher Macht sowie zu einem bedeutenden kirchlichen und kulturellen Ort. Unter Karl IV. entwickelte sie sich im 14. Jahrhundert zur Kaiserresidenz, und 1344 begann der Bau des gotischen Veitsdoms. Die Hussitenkriege unterbrachen die Arbeiten; fertiggestellt wurde der Dom erst 1929. Der Architekt Benedikt Ried prägte unter den Jagiellonen den spätgotischen Königspalast und schuf mit dem Vladislavsaal ein Meisterwerk. Das Goldene Gässchen entstand Ende des 15. Jahrhunderts im Zuge des nördlichen Befestigungsbaus. Seine kleinen Häuser bewohnten einst Burgschützen, Handwerker und Goldschmiede. Nach der Gründung der Tschechoslowakei 1918 wurde die Burg erneut zum Sitz des Staatsoberhauptes; der slowenische Architekt Jože Plečnik gestaltete Teile des Areals neu. Bis heute verbindet dieser Ort staatliche Repräsentation mit einem einzigartigen Ensemble, das die Geschichte Böhmens erzählt.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Bau des Veitsdoms begann 1344. Nach Jahrhunderten der Unterbrechungen wurde die fertiggestellte Kathedrale 1929 geweiht.',
    imageAlt: 'Panoramablick auf den Veitsdom und die Höfe der Prager Burg',
    back: 'Zurück nach Prag'
  },
  en: {
    locale: 'en_US',
    title: 'Prague Castle – a thousand years of Czech history above the Vltava | Europe Explorer',
    description: 'Explore Prague Castle, St Vitus Cathedral, the Old Royal Palace, St George’s Basilica and Golden Lane – the historic seat of Bohemian rulers and Czech presidents.',
    kicker: 'A thousand years of power, faith and Czech statehood',
    lead: 'For more than a thousand years, Czech history has unfolded on the hill above the Vltava. Prague Castle is not a single building but an extensive world of courtyards, palaces, churches, gardens and quiet corners, where Romanesque beginnings meet Gothic grandeur and modern architecture.',
    support: 'Discover more castle landmarks, courtyards and interesting places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From an early medieval stronghold to the seat of presidents',
    story: 'Archaeological research suggests that Prague Castle began to take shape around 880, when Prince Bořivoj of the Přemyslid dynasty chose the hill above the Vltava as his seat. The first stone building was the Church of the Virgin Mary; churches dedicated to St George and St Vitus followed in the first half of the 10th century. The castle gradually became a centre of princely and royal power as well as an important religious and cultural place. Under Charles IV in the 14th century it developed into an imperial residence, and construction of the Gothic St Vitus Cathedral began in 1344. The Hussite Wars interrupted the work, and the cathedral was not completed until 1929. Under the Jagiellonian kings, architect Benedikt Ried reshaped the royal palace in late Gothic style and created the remarkable Vladislav Hall. Golden Lane appeared at the end of the 15th century as the northern fortifications were built; its small houses were home to castle guards, craftsmen and goldsmiths. After Czechoslovakia was founded in 1918, the castle once again became the seat of the head of state, and the Slovenian architect Jože Plečnik transformed parts of the complex. Today, this historic ensemble remains both a centre of state representation and a place where the story of the Czech lands can be read in stone.',
    factLabel: 'Did you know?',
    fact: 'Construction of St Vitus Cathedral began in 1344, but the completed cathedral was not consecrated until 1929.',
    imageAlt: 'Panoramic view of St Vitus Cathedral and the courtyards of Prague Castle',
    back: 'Back to Prague'
  },
  es: {
    locale: 'es_ES',
    title: 'Castillo de Praga – mil años de historia checa sobre el Moldava | Europe Explorer',
    description: 'Descubre el Castillo de Praga, la catedral de San Vito, el Palacio Real Antiguo, la basílica de San Jorge y el Callejón del Oro, antigua sede de los gobernantes de Bohemia.',
    kicker: 'Mil años de poder, fe e identidad checa',
    lead: 'Durante más de mil años, la historia checa se ha escrito en la colina que domina el Moldava. El Castillo de Praga no es un solo edificio, sino un amplio conjunto de patios, palacios, iglesias, jardines y rincones donde conviven los orígenes románicos, la grandeza gótica y la arquitectura moderna.',
    support: 'Descubre otros monumentos del castillo, patios y lugares interesantes de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De fortaleza altomedieval a sede de los presidentes',
    story: 'Según las investigaciones arqueológicas, el Castillo de Praga empezó a formarse hacia el año 880, cuando el príncipe Bořivoj, de la dinastía de los Přemyslidas, eligió la colina sobre el Moldava como residencia. El primer edificio de piedra fue la iglesia de la Virgen María; en la primera mitad del siglo X se añadieron las iglesias de San Jorge y San Vito. Poco a poco, el castillo se convirtió en centro del poder principesco y real, además de un importante lugar religioso y cultural. Bajo Carlos IV, en el siglo XIV, pasó a ser residencia imperial y en 1344 comenzó la construcción de la catedral gótica de San Vito. Las guerras husitas interrumpieron las obras y el templo no se terminó hasta 1929. Durante el reinado de los Jagellón, el arquitecto Benedikt Ried transformó el palacio real y creó la extraordinaria Sala Vladislav. El Callejón del Oro surgió a finales del siglo XV junto a las nuevas fortificaciones del norte; sus pequeñas casas fueron habitadas por guardias, artesanos y orfebres. Tras la fundación de Checoslovaquia en 1918, el castillo volvió a ser sede del jefe del Estado y el arquitecto esloveno Jože Plečnik renovó varias partes del recinto. Hoy, este conjunto une la representación institucional con un patrimonio que cuenta la historia de las tierras checas.',
    factLabel: '¿Sabías que…?',
    fact: 'La construcción de la catedral de San Vito comenzó en 1344, pero el templo terminado no fue consagrado hasta 1929.',
    imageAlt: 'Vista panorámica de la catedral de San Vito y los patios del Castillo de Praga',
    back: 'Volver a Praga'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Château de Prague – mille ans d’histoire tchèque au-dessus de la Vltava | Europe Explorer',
    description: 'Découvrez le château de Prague, la cathédrale Saint-Guy, l’ancien palais royal, la basilique Saint-Georges et la Ruelle d’Or, ancienne résidence des souverains de Bohême.',
    kicker: 'Mille ans de pouvoir, de foi et d’histoire tchèque',
    lead: 'Depuis plus de mille ans, l’histoire tchèque se construit sur la colline qui domine la Vltava. Le château de Prague n’est pas un bâtiment unique, mais un vaste ensemble de cours, palais, églises, jardins et recoins où se rencontrent héritage roman, grandeur gothique et architecture moderne.',
    support: 'Découvrez d’autres monuments du château, ses cours et les lieux intéressants des environs sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'D’un site fortifié du haut Moyen Âge à la résidence des présidents',
    story: 'Les recherches archéologiques situent les débuts du château de Prague vers 880, lorsque le prince Bořivoj, de la dynastie des Přemyslides, choisit la colline au-dessus de la Vltava pour y établir sa résidence. Le premier édifice en pierre fut l’église de la Vierge Marie ; celles de Saint-Georges et de Saint-Guy furent fondées dans la première moitié du Xe siècle. Le château devint progressivement le centre du pouvoir princier puis royal, mais aussi un important lieu religieux et culturel. Sous Charles IV, au XIVe siècle, il prit le rang de résidence impériale et la construction de la cathédrale gothique Saint-Guy commença en 1344. Les guerres hussites interrompirent les travaux et l’édifice ne fut achevé qu’en 1929. Sous les Jagellon, l’architecte Benedikt Ried transforma le palais royal et réalisa la remarquable salle Vladislav. La Ruelle d’Or apparut à la fin du XVe siècle lors de la construction des fortifications du nord ; ses petites maisons abritèrent gardes, artisans et orfèvres. Après la naissance de la Tchécoslovaquie en 1918, le château redevint le siège du chef de l’État et l’architecte slovène Jože Plečnik réaménagea plusieurs parties du site. Aujourd’hui, ce lieu associe la représentation de l’État à un ensemble patrimonial qui raconte l’histoire des pays tchèques.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La construction de la cathédrale Saint-Guy débuta en 1344, mais l’édifice achevé ne fut consacré qu’en 1929.',
    imageAlt: 'Vue panoramique de la cathédrale Saint-Guy et des cours du château de Prague',
    back: 'Retour à Prague'
  },
  it: {
    locale: 'it_IT',
    title: 'Castello di Praga – mille anni di storia ceca sopra la Moldava | Europe Explorer',
    description: 'Scopri il Castello di Praga, la cattedrale di San Vito, il Vecchio Palazzo Reale, la basilica di San Giorgio e il Vicolo d’Oro, storica sede dei sovrani boemi.',
    kicker: 'Mille anni di potere, fede e identità ceca',
    lead: 'Da oltre mille anni la storia ceca prende forma sulla collina che domina la Moldava. Il Castello di Praga non è un unico edificio, ma un vasto complesso di cortili, palazzi, chiese, giardini e angoli raccolti, dove le origini romaniche incontrano la grandiosità gotica e l’architettura moderna.',
    support: 'Scopri altri monumenti del castello, cortili e luoghi interessanti nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da fortezza altomedievale a sede dei presidenti',
    story: 'Secondo le ricerche archeologiche, il Castello di Praga iniziò a prendere forma intorno all’880, quando il principe Bořivoj della dinastia dei Přemyslidi scelse la collina sopra la Moldava come propria sede. Il primo edificio in muratura fu la chiesa della Vergine Maria; nella prima metà del X secolo sorsero anche le chiese di San Giorgio e San Vito. Il castello divenne gradualmente il centro del potere principesco e reale, oltre che un importante luogo religioso e culturale. Nel XIV secolo, sotto Carlo IV, si trasformò in residenza imperiale e nel 1344 iniziò la costruzione della cattedrale gotica di San Vito. Le guerre hussite interruppero i lavori e la cattedrale fu completata soltanto nel 1929. Durante il regno degli Jagelloni, l’architetto Benedikt Ried rinnovò il palazzo reale in stile tardogotico e realizzò la splendida Sala Vladislao. Il Vicolo d’Oro nacque alla fine del XV secolo insieme alle nuove fortificazioni settentrionali; le sue piccole case ospitarono guardie, artigiani e orafi. Dopo la nascita della Cecoslovacchia nel 1918, il castello tornò a essere sede del capo dello Stato e l’architetto sloveno Jože Plečnik ne trasformò alcune parti. Oggi il complesso unisce la rappresentanza istituzionale a un patrimonio che racconta la storia delle terre ceche.',
    factLabel: 'Lo sapevi?',
    fact: 'La costruzione della cattedrale di San Vito iniziò nel 1344, ma l’edificio completato fu consacrato soltanto nel 1929.',
    imageAlt: 'Veduta panoramica della cattedrale di San Vito e dei cortili del Castello di Praga',
    back: 'Torna a Praga'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Praagse Burcht – duizend jaar Tsjechische geschiedenis boven de Moldau | Europe Explorer',
    description: 'Ontdek de Praagse Burcht, de Sint-Vituskathedraal, het Oude Koninklijk Paleis, de Sint-Jorisbasiliek en het Gouden Straatje, eeuwenlang het centrum van de Boheemse macht.',
    kicker: 'Duizend jaar macht, geloof en Tsjechische geschiedenis',
    lead: 'Al meer dan duizend jaar wordt de Tsjechische geschiedenis geschreven op de heuvel boven de Moldau. De Praagse Burcht is geen enkel gebouw, maar een uitgestrekt geheel van binnenplaatsen, paleizen, kerken, tuinen en stille hoekjes, waar romaanse oorsprong, gotische grandeur en moderne architectuur samenkomen.',
    support: 'Ontdek meer burchtmonumenten, binnenplaatsen en interessante plekken in de omgeving op de kaart van Europe Explorer.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van vroegmiddeleeuwse burcht tot zetel van presidenten',
    story: 'Archeologisch onderzoek wijst erop dat de Praagse Burcht rond 880 vorm kreeg, toen vorst Bořivoj uit de Přemysliden-dynastie de heuvel boven de Moldau als zijn residentie koos. Het eerste stenen gebouw was de Mariakerk; in de eerste helft van de tiende eeuw volgden kerken gewijd aan Sint-Joris en Sint-Vitus. De burcht groeide uit tot het centrum van de vorstelijke en koninklijke macht en werd ook een belangrijk religieus en cultureel middelpunt. Onder Karel IV ontwikkelde het complex zich in de veertiende eeuw tot keizerlijke residentie en in 1344 begon de bouw van de gotische Sint-Vituskathedraal. De Hussietenoorlogen legden het werk stil; pas in 1929 werd de kathedraal voltooid. Onder de Jagiellonen gaf architect Benedikt Ried het koninklijk paleis zijn laatgotische karakter en ontwierp hij de indrukwekkende Vladislavzaal. Het Gouden Straatje ontstond aan het einde van de vijftiende eeuw bij de aanleg van de noordelijke verdedigingswerken. De kleine huizen werden bewoond door burchtwachters, ambachtslieden en goudsmeden. Na de stichting van Tsjechoslowakije in 1918 werd de burcht opnieuw de zetel van het staatshoofd; de Sloveense architect Jože Plečnik vernieuwde delen van het complex. Vandaag gaan staatsceremonieel en een uitzonderlijk historisch erfgoed hier hand in hand.',
    factLabel: 'Wist je dat?',
    fact: 'De bouw van de Sint-Vituskathedraal begon in 1344, maar de voltooide kerk werd pas in 1929 ingewijd.',
    imageAlt: 'Panoramisch uitzicht op de Sint-Vituskathedraal en de binnenplaatsen van de Praagse Burcht',
    back: 'Terug naar Praag'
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
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: NAME[lang], alternateName: ['Prague Castle', 'Prager Burg', 'Castillo de Praga', 'Château de Prague', 'Castello di Praga', 'Praagse Burcht'], containedInPlace: { '@type': 'City', name: 'Prague' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
${pragueBreadcrumbSchema(lang)}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:46px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related{padding:38px clamp(22px,5.5vw,90px) 48px;border-top:1px solid #263647}.related-inner{max-width:1180px;margin:0 auto}.region-label{color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.5px;text-transform:uppercase;margin:0 0 8px}.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.related-intro{color:#aab8c2;line-height:1.7;max-width:720px}.related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:22px 0}.related-card{display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none}.related-card strong{display:block;margin-bottom:7px}.related-card span{display:block;color:#aab8c2;font-size:13px;line-height:1.55}.related-card small{display:block;margin-top:12px;color:#e5a45f;font:11px monospace}.related-card:hover{border-color:#e5a45f}.region-link{display:inline-block;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.related{padding:30px 22px 38px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${pragueBreadcrumb(lang)}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME[lang])}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="671" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${pragueRelated(lang, 'cz-prague-castle')}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
