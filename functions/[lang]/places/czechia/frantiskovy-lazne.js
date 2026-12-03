const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/frantiskovy-lazne'
const CENTER = { lat: '50.1200', lon: '12.3515', zoom: '16' }
const GEO = { lat: 50.117222, lon: 12.350556 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Františkovy Lázně – klasicistní elegance a prameny | Europe Explorer',
    description: 'Objevte Františkovy Lázně, lázeňské město založené roku 1793. Kolonády, minerální prameny, parky a památka UNESCO v západních Čechách.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY',
    kicker: 'Město, které vyrostlo kolem minerálních pramenů',
    lead: 'Františkovy Lázně působí jako promyšlená lázeňská scenérie: světlé klasicistní domy, kolonády, pavilony pramenů a zelené parky tu vytvářejí harmonický celek, který si dodnes uchoval atmosféru evropských lázní 19. století.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat lázeňské centrum, prameny i další místa ve Františkových Lázních a okolí.',
    cta: 'Prozkoumat město',
    storyTitle: 'Lázeňské město navržené kolem vody',
    story: 'Příběh Františkových Lázní začal dávno před vznikem samotného města. O zdejších minerálních vodách existuje písemná zmínka už z roku 1502, ale skutečný rozvoj lázní přišel na konci 18. století. Roku 1793 byla založena nová lázeňská osada a dvorským dekretem z 27. dubna získala jméno odkazující na císaře Františka. Za jejím vznikem stál také chebský lékař Bernhard Adler, který usiloval o zpřístupnění pramenů a organizaci lázeňského provozu. Město se postupně rozvíjelo jako pravidelně komponovaný celek s lázeňskými domy, kolonádami, pavilony a parky. Právě tato jednota architektury a krajiny je jedním z důvodů, proč byly Františkovy Lázně v roce 2021 zapsány spolu s dalšími deseti evropskými lázeňskými městy na seznam světového dědictví UNESCO. Mezi charakteristické stavby patří kolonáda s budovou uhličitých lázní i pavilony minerálních pramenů. Symbolem města se stal František – socha chlapce s rybou od chebského sochaře Karla Mayerla. Františkovy Lázně tak nejsou jen místem léčebných procedur, ale pozoruhodným dokladem toho, jak se kolem vody zrodila celá městská kultura.',
    factLabel: 'Věděli jste?',
    fact: 'Františkovy Lázně byly roku 1865 povýšeny na město. Jejich lázeňské centrum je od roku 1992 městskou památkovou rezervací.',
    imageAlt: 'Klasicistní kolonáda s budovou uhličitých lázní na náměstí Míru ve Františkových Lázních',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Franzensbad – klassizistische Eleganz und Mineralquellen | Europe Explorer',
    description: 'Entdecken Sie Franzensbad, den 1793 gegründeten Kurort mit Kolonnaden, Mineralquellen, Parks und UNESCO-Welterbe in Westböhmen.',
    eyebrow: 'TSCHECHIEN · WESTBÖHMEN',
    kicker: 'Eine Stadt, die rund um Mineralquellen entstand',
    lead: 'Franzensbad wirkt wie ein bewusst gestaltetes Kurensemble: helle klassizistische Häuser, Kolonnaden, Quellenpavillons und grüne Parks verbinden sich zu einem harmonischen Stadtbild, das bis heute an die europäische Kurkultur des 19. Jahrhunderts erinnert.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte das Kurzentrum, die Quellen und weitere Orte in Franzensbad und Umgebung.',
    cta: 'Stadt erkunden',
    storyTitle: 'Ein Kurort, dessen Mittelpunkt das Wasser ist',
    story: 'Die Geschichte von Franzensbad begann lange vor der Gründung der Stadt. Eine schriftliche Erwähnung der Mineralquellen in der Umgebung stammt bereits aus dem Jahr 1502; zum eigentlichen Aufschwung kam es jedoch erst gegen Ende des 18. Jahrhunderts. 1793 wurde eine neue Kuranlage gegründet. Ein Hofdekret vom 27. April gab ihr den Namen zu Ehren von Kaiser Franz. Zu den Wegbereitern gehörte auch der Egerer Arzt Bernhard Adler, der sich für den Zugang zu den Quellen und eine geordnete Kureinrichtung einsetzte. Nach und nach entstand ein planmäßig angelegter Ort mit Kurhäusern, Kolonnaden, Quellenpavillons und Parkanlagen. Das Zusammenspiel von Architektur und Landschaft gehört zu den prägenden Merkmalen des Kurortes. Deshalb wurde Franzensbad 2021 gemeinsam mit zehn weiteren europäischen Kurstädten als Teil der Great Spa Towns of Europe in die UNESCO-Welterbeliste aufgenommen. Zu den markanten Bauwerken zählen die Kolonnade mit dem Gebäude der Gasbäder und die Pavillons der Mineralquellen. Ein bekanntes Wahrzeichen ist der František – die Statue eines Jungen mit einem Fisch, geschaffen vom Egerer Bildhauer Karel Mayerl. Franzensbad ist damit nicht nur ein Ort für Kuranwendungen, sondern ein eindrucksvolles Zeugnis einer Stadtkultur, die rund um das Wasser entstand.',
    factLabel: 'Wussten Sie schon?',
    fact: '1865 wurde Franzensbad zur Stadt erhoben. Das historische Kurzentrum steht seit 1992 unter Denkmalschutz als städtisches Denkmalreservat.',
    imageAlt: 'Klassizistische Kolonnade mit dem Gebäude der Gasbäder am Friedensplatz in Franzensbad',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Františkovy Lázně – classical spa elegance and mineral springs | Europe Explorer',
    description: 'Discover Františkovy Lázně, founded in 1793, with its colonnades, mineral springs, parks and UNESCO-listed spa heritage in western Czechia.',
    eyebrow: 'CZECHIA · WEST BOHEMIA',
    kicker: 'A town shaped by its mineral springs',
    lead: 'Františkovy Lázně feels like a carefully composed spa setting: pale classical buildings, colonnades, spring pavilions and leafy parks form a harmonious whole that still evokes the great European resorts of the nineteenth century.',
    support: 'Explore the spa centre, mineral springs and other places in Františkovy Lázně and its surroundings on the Europe Explorer map.',
    cta: 'Explore the town',
    storyTitle: 'A spa town planned around water',
    story: 'The story of Františkovy Lázně began long before the town itself was founded. Mineral waters in the area were mentioned in writing as early as 1502, but the spa’s real development came at the end of the eighteenth century. A new spa settlement was established in 1793, and a court decree dated 27 April gave it a name honouring Emperor Francis. One of the people behind its development was Bernhard Adler, a physician from nearby Cheb who worked to make the springs accessible and organise the spa facilities. The settlement gradually took shape as a carefully planned ensemble of spa houses, colonnades, spring pavilions and parks. This relationship between architecture and landscape is one of the town’s defining qualities. In 2021, Františkovy Lázně was inscribed alongside ten other European spa towns as part of the Great Spa Towns of Europe UNESCO World Heritage property. Distinctive buildings include the colonnade and gas-bath complex, as well as the pavilions protecting individual springs. The town’s best-known symbol is František, a statue of a boy holding a fish by the Cheb sculptor Karel Mayerl. Františkovy Lázně is therefore more than a place for spa treatments: it is a remarkable record of an urban culture that grew around water.',
    factLabel: 'Did you know?',
    fact: 'Františkovy Lázně was granted town status in 1865. Its historic spa centre has been a municipal heritage reservation since 1992.',
    imageAlt: 'Classical colonnade and gas-bath building on Míru Square in Františkovy Lázně',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Františkovy Lázně – elegancia clásica y fuentes minerales | Europe Explorer',
    description: 'Descubre Františkovy Lázně, fundada en 1793: columnatas, manantiales minerales, parques y patrimonio termal de la UNESCO en el oeste de Chequia.',
    eyebrow: 'CHEQUIA · BOHEMIA OCCIDENTAL',
    kicker: 'Una ciudad nacida alrededor de sus aguas minerales',
    lead: 'Františkovy Lázně parece un conjunto termal diseñado con cuidado: edificios clásicos de tonos claros, columnatas, pabellones de fuentes y parques arbolados forman una armonía que aún evoca los grandes balnearios europeos del siglo XIX.',
    support: 'Explora en el mapa de Europe Explorer el centro termal, los manantiales y otros lugares de Františkovy Lázně y sus alrededores.',
    cta: 'Explorar la ciudad',
    storyTitle: 'Una ciudad balneario concebida alrededor del agua',
    story: 'La historia de Františkovy Lázně comenzó mucho antes de que existiera la ciudad. Las aguas minerales de la zona aparecen mencionadas por escrito ya en 1502, aunque el verdadero desarrollo del balneario llegó a finales del siglo XVIII. En 1793 se fundó un nuevo asentamiento termal y un decreto de la corte fechado el 27 de abril le dio un nombre en honor al emperador Francisco. Entre las personas decisivas para su desarrollo estuvo Bernhard Adler, médico de la cercana Cheb, que trabajó para facilitar el acceso a los manantiales y organizar las instalaciones balnearias. Poco a poco surgió una ciudad planificada con casas de baños, columnatas, pabellones de fuentes y parques. La relación entre arquitectura y paisaje es una de sus características más reconocibles. En 2021, Františkovy Lázně fue inscrita junto con otras diez ciudades termales europeas en el bien UNESCO de las Grandes Ciudades Balneario de Europa. Entre sus edificios característicos destacan la columnata y el conjunto de los baños de gas, además de los pabellones que protegen los manantiales. El símbolo más conocido de la ciudad es František, la estatua de un niño con un pez realizada por el escultor de Cheb Karel Mayerl. Así, Františkovy Lázně es mucho más que un lugar de tratamientos: conserva el testimonio de una cultura urbana que nació alrededor del agua.',
    factLabel: '¿Sabías que…?',
    fact: 'Františkovy Lázně obtuvo el título de ciudad en 1865. Su centro termal histórico es reserva monumental urbana desde 1992.',
    imageAlt: 'Columnata clásica y edificio de los baños de gas en la plaza Míru de Františkovy Lázně',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Františkovy Lázně – élégance classique et sources minérales | Europe Explorer',
    description: 'Découvrez Františkovy Lázně, fondée en 1793 : colonnades, sources minérales, parcs et patrimoine thermal inscrit à l’UNESCO en Bohême occidentale.',
    eyebrow: 'TCHÉQUIE · BOHÊME OCCIDENTALE',
    kicker: 'Une ville façonnée par ses sources minérales',
    lead: 'Františkovy Lázně ressemble à un ensemble thermal soigneusement composé : bâtiments classiques aux tons clairs, colonnades, pavillons de sources et parcs arborés forment un paysage harmonieux qui évoque encore les grandes stations européennes du XIXe siècle.',
    support: 'Explorez sur la carte Europe Explorer le centre thermal, les sources et d’autres lieux de Františkovy Lázně et de ses environs.',
    cta: 'Explorer la ville',
    storyTitle: 'Une ville thermale organisée autour de l’eau',
    story: 'L’histoire de Františkovy Lázně a commencé bien avant la fondation de la ville. Les eaux minérales de la région sont mentionnées par écrit dès 1502, mais le véritable essor thermal date de la fin du XVIIIe siècle. Une nouvelle station fut fondée en 1793 et un décret de la cour du 27 avril lui donna un nom en hommage à l’empereur François. Le médecin Bernhard Adler, originaire de Cheb toute proche, joua un rôle important dans son développement en œuvrant pour rendre les sources accessibles et organiser les installations thermales. Peu à peu, une ville au plan régulier prit forme autour des maisons de cure, des colonnades, des pavillons de sources et des parcs. L’union de l’architecture et du paysage constitue l’un de ses traits les plus caractéristiques. En 2021, Františkovy Lázně fut inscrite avec dix autres villes thermales européennes au patrimoine mondial de l’UNESCO sous le nom des Grandes villes d’eaux d’Europe. Parmi les bâtiments marquants figurent la colonnade et l’ensemble des bains gazeux, ainsi que les pavillons protégeant les différentes sources. Le symbole le plus connu de la ville est František, une statue de garçon tenant un poisson, réalisée par le sculpteur de Cheb Karel Mayerl. Františkovy Lázně est ainsi bien plus qu’un lieu de soins : c’est un témoignage remarquable d’une culture urbaine née autour de l’eau.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Františkovy Lázně a obtenu le statut de ville en 1865. Son centre thermal historique est une zone de conservation du patrimoine urbain depuis 1992.',
    imageAlt: 'Colonnade classique et bâtiment des bains gazeux sur la place Míru à Františkovy Lázně',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Františkovy Lázně – eleganza classica e sorgenti minerali | Europe Explorer',
    description: 'Scopri Františkovy Lázně, fondata nel 1793: colonnati, sorgenti minerali, parchi e patrimonio termale UNESCO nella Boemia occidentale.',
    eyebrow: 'CECHIA · BOEMIA OCCIDENTALE',
    kicker: 'Una città modellata dalle sue sorgenti minerali',
    lead: 'Františkovy Lázně sembra un complesso termale progettato con cura: edifici classici dai toni chiari, colonnati, padiglioni delle sorgenti e parchi alberati compongono un insieme armonioso che conserva l’atmosfera delle grandi località termali europee dell’Ottocento.',
    support: 'Esplora sulla mappa di Europe Explorer il centro termale, le sorgenti e altri luoghi di Františkovy Lázně e dei dintorni.',
    cta: 'Esplora la città',
    storyTitle: 'Una città termale progettata intorno all’acqua',
    story: 'La storia di Františkovy Lázně iniziò molto prima della fondazione della città. Le acque minerali della zona sono documentate per iscritto già nel 1502, ma il vero sviluppo termale arrivò alla fine del Settecento. Nel 1793 fu fondato un nuovo insediamento termale e un decreto di corte del 27 aprile gli assegnò un nome in onore dell’imperatore Francesco. Tra i protagonisti della sua nascita vi fu Bernhard Adler, medico della vicina Cheb, che si impegnò per rendere accessibili le sorgenti e organizzare le strutture termali. Nel tempo prese forma una città pianificata, con case di cura, colonnati, padiglioni delle sorgenti e parchi. Il rapporto tra architettura e paesaggio è uno degli elementi che più la caratterizzano. Nel 2021 Františkovy Lázně è stata iscritta, insieme ad altre dieci città termali europee, nel sito UNESCO delle Grandi città termali d’Europa. Tra gli edifici più riconoscibili figurano il colonnato con il complesso dei bagni gassosi e i padiglioni che proteggono le diverse sorgenti. Il simbolo più famoso della città è František, la statua di un ragazzo con un pesce realizzata dallo scultore di Cheb Karel Mayerl. Františkovy Lázně è quindi molto più di una località per trattamenti: è una testimonianza significativa di una cultura urbana nata intorno all’acqua.',
    factLabel: 'Lo sapevi?',
    fact: 'Františkovy Lázně ottenne il titolo di città nel 1865. Il suo centro termale storico è riserva monumentale urbana dal 1992.',
    imageAlt: 'Colonnato classico e edificio dei bagni gassosi in piazza Míru a Františkovy Lázně',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Františkovy Lázně – klassieke elegantie en mineraalbronnen | Europe Explorer',
    description: 'Ontdek Františkovy Lázně, gesticht in 1793, met colonnades, mineraalbronnen, parken en UNESCO-kuurerfgoed in West-Bohemen.',
    eyebrow: 'TSJECHIË · WEST-BOHEMEN',
    kicker: 'Een stad gevormd door haar mineraalbronnen',
    lead: 'Františkovy Lázně oogt als een zorgvuldig ontworpen kuuroord: lichte classicistische gebouwen, colonnades, bronpaviljoens en groene parken vormen samen een harmonieus geheel dat nog altijd de sfeer van de Europese kuuroorden uit de negentiende eeuw ademt.',
    support: 'Ontdek op de Europe Explorer-kaart het kuurcentrum, de bronnen en andere plekken in Františkovy Lázně en omgeving.',
    cta: 'Verken de stad',
    storyTitle: 'Een kuurstad ontworpen rond water',
    story: 'De geschiedenis van Františkovy Lázně begon lang voordat de stad zelf werd gesticht. De mineraalbronnen in de omgeving werden al in 1502 schriftelijk vermeld, maar de echte ontwikkeling als kuuroord kwam pas aan het einde van de achttiende eeuw. In 1793 werd een nieuwe kuurnederzetting gesticht. Een hofdecreet van 27 april gaf haar een naam ter ere van keizer Frans. Ook de arts Bernhard Adler uit het nabijgelegen Cheb speelde een belangrijke rol: hij zette zich in om de bronnen toegankelijk te maken en de kuurvoorzieningen te organiseren. Geleidelijk ontstond een planmatig aangelegde plaats met kuurhuizen, colonnades, bronpaviljoens en parken. Juist de samenhang tussen architectuur en landschap bepaalt het karakter van de stad. In 2021 werd Františkovy Lázně samen met tien andere Europese kuursteden opgenomen in het UNESCO-werelderfgoed Great Spa Towns of Europe. Tot de kenmerkende gebouwen behoren de colonnade met het complex van de gasbaden en de paviljoens rond de minerale bronnen. Het bekendste symbool van de stad is František: een beeld van een jongen met een vis, gemaakt door de beeldhouwer Karel Mayerl uit Cheb. Františkovy Lázně is daarmee veel meer dan een plaats voor kuurbehandelingen; het is een bijzonder voorbeeld van een stedelijke cultuur die rond water is ontstaan.',
    factLabel: 'Wist je dat?',
    fact: 'Františkovy Lázně kreeg in 1865 stadsrechten. Het historische kuurcentrum is sinds 1992 een beschermd stadsgezicht.',
    imageAlt: 'Classicistische colonnade met het gebouw van de gasbaden aan het Míru-plein in Františkovy Lázně',
    back: 'Terug naar Europe Explorer'
  }
}

const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Franti%C5%A1kovy_L%C3%A1zn%C4%9B_kolon%C3%A1da.jpg/1280px-Franti%C5%A1kovy_L%C3%A1zn%C4%9B_kolon%C3%A1da.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Franti%C5%A1kovy_L%C3%A1zn%C4%9B_kolon%C3%A1da.jpg',
  author: 'Lubor Ferenc',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
  const countryName = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }[lang]
  const regionName = { cs: 'Západní Čechy', de: 'Westböhmen', en: 'West Bohemia', es: 'Bohemia occidental', fr: 'Bohême occidentale', it: 'Boemia occidentale', nl: 'West-Bohemen' }[lang]
  const currentName = { cs: 'Františkovy Lázně', de: 'Franzensbad', en: 'Františkovy Lázně', es: 'Františkovy Lázně', fr: 'Františkovy Lázně', it: 'Františkovy Lázně', nl: 'Františkovy Lázně' }[lang]
  const breadcrumb = [
    { '@type': 'ListItem', position: 1, name: countryName, item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
    { '@type': 'ListItem', position: 3, name: currentName, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Františkovy Lázně', alternateName: ['Franzensbad', 'Frantiskovy Lazne'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Karlovy Vary Region' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumb }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/czechia">\${escapeHtml(countryName)}</a><span aria-hidden="true">›</span><a href="/\${lang}/places/czechia/west-bohemia">\${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">\${escapeHtml(currentName)}</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Františkovy Lázně</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="1280" height="853" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}/places/czechia">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
