import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/zatec'
const CENTER = { lat: '50.33004', lon: '13.54424', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/%C5%BDatec_-_pohled_z_radnice_na_n%C3%A1m%C4%9Bst%C3%AD._Zatec_-_view_from_Town_Hall_Square._-_panoramio.jpg/1280px-%C5%BDatec_-_pohled_z_radnice_na_n%C3%A1m%C4%9Bst%C3%AD._Zatec_-_view_from_Town_Hall_Square._-_panoramio.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C5%BDatec_-_pohled_z_radnice_na_n%C3%A1m%C4%9Bst%C3%AD._Zatec_-_view_from_Town_Hall_Square._-_panoramio.jpg',
  author: 'samsonet dodo',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const REGION = {
  cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia',
  es: 'Bohemia del Norte', fr: 'Bohême du Nord',
  it: 'Boemia settentrionale', nl: 'Noord-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Žatec – město chmele, historické centrum a krajina UNESCO | Europe Explorer",
    "description": "Objevte Žatec: královské město s chmelařskou tradicí, radniční věží, Chrámem Chmele a Piva a krajinou žateckého chmele zapsanou na seznamu UNESCO.",
    "kicker": "Město, kde se historie píše chmelem",
    "lead": "Žatec je město, jehož podobu po staletí utvářelo pěstování, zpracování a obchod se chmelem. Nad náměstím Svobody se zvedá radniční věž, v historickém centru se zachovaly domy a technické stavby spojené s chmelařstvím a v Pražském předměstí najdete rozsáhlý soubor někdejších skladů a sušáren. Spolu s okolními chmelnicemi tvoří jedinečnou kulturní krajinu zapsanou na seznamu světového dědictví UNESCO.",
    "support": "Prohlédněte si historické centrum Žatce i okolní chmelařskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od přemyslovského hradiště k světové metropoli chmele",
    "story": "Strategické místo nad řekou Ohří bylo osídleno už v raném středověku. První písemná zmínka o Žatci pochází z roku 1004, kdy se jeho jméno objevilo v kronice Thietmara Merseburského. Z hradiště se postupně rozvinulo významné správní a obchodní centrum Poohří. Roku 1265 udělil král Přemysl Otakar II. městu důležitá privilegia a Žatec se zařadil mezi královská města. Jeho dějiny jsou úzce spojené s chmelem: první písemná zpráva o zdejší chmelnici pochází z roku 1348 a v dalších staletích se Žatecko stalo jednou z nejvýznamnějších chmelařských oblastí Evropy. V 19. století přinesl rozmach obchodu s chmelem rozsáhlou modernizaci a vznik průmyslového předměstí s budovami určenými k sušení, skladování, balení a obchodování s chmelem. Právě propojení historického města s venkovskými chmelnicemi je mimořádné: památka UNESCO Žatec a krajina žateckého chmele byla zapsána na seznam světového dědictví v roce 2023. V Žatci stojí za pozornost také Chrám Chmele a Piva s Chmelovým majákem a chmelovým orlojem, stejně jako Chmelařské muzeum, které přibližuje vývoj pěstování a zpracování chmele.",
    "factLabel": "Věděli jste?",
    "fact": "První písemná zpráva o chmelnici v Žatci pochází už z roku 1348. Samotná tradice pěstování a zpracování chmele v krajině přesahuje 700 let.",
    "imageAlt": "Pohled z radniční věže na náměstí Svobody a historické centrum Žatce",
    "back": "Zpět na Česko"
  },
  "de": {
    "locale": "de_DE",
    "title": "Saaz – die Stadt des Hopfens, historische Altstadt und UNESCO-Kulturlandschaft | Europe Explorer",
    "description": "Entdecken Sie Saaz mit seiner Hopfentradition, dem Rathausturm, dem Hopfen- und Biertempel und der UNESCO-Welterbestätte der Saazer Hopfenlandschaft.",
    "kicker": "Eine Stadt, deren Geschichte vom Hopfen geprägt ist",
    "lead": "Saaz ist eine Stadt, deren Erscheinungsbild seit Jahrhunderten vom Anbau, der Verarbeitung und dem Handel mit Hopfen geprägt wird. Über dem Marktplatz erhebt sich der Rathausturm; in der Altstadt sind Gebäude und technische Anlagen aus der Hopfenwirtschaft erhalten geblieben. In der Prager Vorstadt liegt ein weitläufiges Ensemble ehemaliger Hopfenspeicher und Darren. Zusammen mit den Hopfenfeldern der Umgebung bildet es eine einzigartige Kulturlandschaft des UNESCO-Welterbes.",
    "support": "Entdecken Sie die historische Altstadt von Saaz und die umliegende Hopfenlandschaft auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Von der Přemysliden-Burg zur Welthauptstadt des Hopfens",
    "story": "Der strategische Platz oberhalb der Eger war bereits im frühen Mittelalter besiedelt. Die erste schriftliche Erwähnung von Saaz stammt aus dem Jahr 1004 und findet sich in der Chronik Thietmars von Merseburg. Aus dem frühmittelalterlichen Burgwall entwickelte sich ein bedeutendes Verwaltungs- und Handelszentrum des Egerlandes. 1265 verlieh König Přemysl Ottokar II. der Stadt wichtige Privilegien; Saaz gehörte damit zu den königlichen Städten Böhmens. Die Stadtgeschichte ist eng mit dem Hopfen verbunden: Der erste schriftliche Beleg für einen Hopfengarten in Saaz stammt aus dem Jahr 1348. In den folgenden Jahrhunderten entwickelte sich die Region zu einem der bedeutendsten Hopfenanbaugebiete Europas. Der Aufschwung des Hopfenhandels führte im 19. Jahrhundert zu einer umfassenden Modernisierung und zum Ausbau der Prager Vorstadt mit Gebäuden zum Trocknen, Lagern, Verpacken und Handeln von Hopfen. Außergewöhnlich ist das Zusammenspiel der historischen Stadt mit den ländlichen Hopfenfeldern. Die Welterbestätte Saaz und die Saazer Hopfenlandschaft wurde 2023 in die UNESCO-Welterbeliste aufgenommen. In der Stadt lohnen sich außerdem der Hopfen- und Biertempel mit dem Hopfen-Leuchtturm und der Hopfen-Astronomischen Uhr sowie das Hopfenmuseum, das die Entwicklung des Hopfenanbaus und seiner Verarbeitung zeigt.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Der erste schriftliche Nachweis eines Hopfengartens in Saaz stammt aus dem Jahr 1348. Die Hopfentradition der Region reicht mehr als 700 Jahre zurück.",
    "imageAlt": "Blick vom Rathausturm auf den Marktplatz und die historische Altstadt von Saaz",
    "back": "Zurück nach Tschechien"
  },
  "en": {
    "locale": "en_US",
    "title": "Žatec – the hop town, historic centre and UNESCO landscape | Europe Explorer",
    "description": "Explore Žatec, the royal town shaped by hops, with its town-hall tower, Hop and Beer Temple and UNESCO-listed Saaz hop landscape.",
    "kicker": "A town whose story has been written in hops",
    "lead": "Žatec is a town whose character has been shaped for centuries by growing, processing and trading hops. The town-hall tower rises above Svobody Square, while the historic centre preserves buildings and industrial structures connected with the hop trade. The Prague Suburb contains an extensive group of former hop warehouses and drying houses. Together with the hop fields outside town, they form an exceptional cultural landscape on the UNESCO World Heritage List.",
    "support": "Explore Žatec’s historic centre and the surrounding hop-growing landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From an early medieval stronghold to a world centre of hops",
    "story": "The strategic site above the Ohře River was settled in the early Middle Ages. The first written reference to Žatec dates from 1004, when its name appeared in the chronicle of Thietmar of Merseburg. The early medieval stronghold gradually developed into an important administrative and trading centre for the Ohře basin. In 1265, King Přemysl Otakar II granted the town important privileges, confirming its position among Bohemia’s royal towns. Žatec’s history is closely tied to hops: the first written record of a hop garden in the town dates from 1348, and over the following centuries the wider region became one of Europe’s most important hop-growing areas. The expansion of the hop trade brought extensive modernisation in the nineteenth century and the growth of the Prague Suburb, with buildings designed for drying, storing, packing and trading hops. What makes the heritage exceptional is the close relationship between the historic town and the rural hop fields. Žatec and the Landscape of Saaz Hops was inscribed on the UNESCO World Heritage List in 2023. In town, visitors can also explore the Hop and Beer Temple, including its Hop Lighthouse and hop astronomical clock, as well as the Hop Museum, which traces the development of hop growing and processing.",
    "factLabel": "Did you know?",
    "fact": "The first written record of a hop garden in Žatec dates from 1348. The region’s hop-growing tradition has continued for more than 700 years.",
    "imageAlt": "View from the town-hall tower over Svobody Square and the historic centre of Žatec",
    "back": "Back to Czechia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Žatec – la ciudad del lúpulo, el centro histórico y el paisaje UNESCO | Europe Explorer",
    "description": "Descubre Žatec, ciudad real marcada por el lúpulo, con su torre del ayuntamiento, el Templo del Lúpulo y la Cerveza y el paisaje de Saaz declarado Patrimonio Mundial.",
    "kicker": "Una ciudad cuya historia está escrita con lúpulo",
    "lead": "Žatec es una ciudad cuyo carácter ha estado marcado durante siglos por el cultivo, el procesamiento y el comercio del lúpulo. La torre del ayuntamiento domina la plaza Svobody; el centro histórico conserva edificios e instalaciones industriales vinculados a esta actividad. En el barrio de Praga se extiende un conjunto de antiguos almacenes y secaderos de lúpulo. Junto con los campos de cultivo de los alrededores, forman un paisaje cultural excepcional inscrito en la Lista del Patrimonio Mundial de la UNESCO.",
    "support": "Explora el centro histórico de Žatec y el paisaje de cultivo del lúpulo que lo rodea en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De fortaleza medieval a capital mundial del lúpulo",
    "story": "El estratégico emplazamiento sobre el río Ohře ya estaba habitado en la Alta Edad Media. La primera referencia escrita a Žatec data de 1004 y aparece en la crónica de Thietmar de Merseburgo. El asentamiento fortificado se convirtió gradualmente en un importante centro administrativo y comercial de la cuenca del Ohře. En 1265, el rey Přemysl Otakar II concedió a la ciudad importantes privilegios, consolidando su posición entre las ciudades reales de Bohemia. La historia de Žatec está estrechamente ligada al lúpulo: el primer documento escrito sobre un campo de lúpulo local data de 1348 y, con el paso de los siglos, la región se convirtió en una de las zonas productoras más importantes de Europa. El auge del comercio del lúpulo impulsó una amplia modernización en el siglo XIX y el desarrollo del barrio de Praga, con edificios destinados a secar, almacenar, embalar y comerciar con el producto. Lo excepcional es la estrecha relación entre la ciudad histórica y los campos rurales. Žatec y el paisaje del lúpulo de Saaz fueron inscritos en la Lista del Patrimonio Mundial de la UNESCO en 2023. En la ciudad también destacan el Templo del Lúpulo y la Cerveza, con su Faro del Lúpulo y su reloj astronómico, y el Museo del Lúpulo, dedicado a la historia de su cultivo y procesamiento.",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera referencia escrita a un campo de lúpulo en Žatec data de 1348. La tradición regional supera los 700 años.",
    "imageAlt": "Vista desde la torre del ayuntamiento sobre la plaza Svobody y el centro histórico de Žatec",
    "back": "Volver a Chequia"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Žatec – la ville du houblon, le centre historique et le paysage UNESCO | Europe Explorer",
    "description": "Découvrez Žatec, ville royale façonnée par le houblon, sa tour de l’hôtel de ville, le Temple du Houblon et de la Bière et le paysage de Saaz inscrit à l’UNESCO.",
    "kicker": "Une ville dont l’histoire s’écrit avec le houblon",
    "lead": "Žatec est une ville dont le caractère est façonné depuis des siècles par la culture, la transformation et le commerce du houblon. La tour de l’hôtel de ville domine la place Svobody ; le centre historique conserve des bâtiments et des installations industrielles liés à cette activité. Le faubourg de Prague rassemble un vaste ensemble d’anciens entrepôts et séchoirs à houblon. Avec les champs des environs, ils forment un paysage culturel exceptionnel inscrit au patrimoine mondial de l’UNESCO.",
    "support": "Découvrez le centre historique de Žatec et le paysage houblonnier environnant sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’un oppidum médiéval à une capitale mondiale du houblon",
    "story": "Le site stratégique dominant la rivière Ohře était déjà occupé au haut Moyen Âge. La première mention écrite de Žatec date de 1004 et apparaît dans la chronique de Thietmar de Mersebourg. La fortification médiévale s’est progressivement développée en un important centre administratif et commercial du bassin de l’Ohře. En 1265, le roi Přemysl Otakar II accorda à la ville d’importants privilèges, confirmant son statut de ville royale de Bohême. L’histoire de Žatec est intimement liée au houblon : le premier document écrit attestant un champ de houblon local date de 1348. Au fil des siècles, la région est devenue l’un des principaux territoires houblonniers d’Europe. L’essor du commerce du houblon entraîna au XIXe siècle une vaste modernisation et le développement du faubourg de Prague, avec des bâtiments destinés au séchage, au stockage, au conditionnement et au commerce du houblon. Le caractère exceptionnel du site tient au lien étroit entre la ville historique et les champs ruraux. Žatec et le paysage du houblon de Saaz ont été inscrits sur la Liste du patrimoine mondial de l’UNESCO en 2023. En ville, le Temple du Houblon et de la Bière, avec son Phare du Houblon et son horloge astronomique, ainsi que le Musée du Houblon permettent de découvrir cette tradition.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première mention écrite d’un champ de houblon à Žatec date de 1348. La tradition de la région dépasse les 700 ans.",
    "imageAlt": "Vue depuis la tour de l’hôtel de ville sur la place Svobody et le centre historique de Žatec",
    "back": "Retour en Tchéquie"
  },
  "it": {
    "locale": "it_IT",
    "title": "Žatec – la città del luppolo, il centro storico e il paesaggio UNESCO | Europe Explorer",
    "description": "Scopri Žatec, città reale legata al luppolo, con la torre del municipio, il Tempio del Luppolo e della Birra e il paesaggio di Saaz patrimonio UNESCO.",
    "kicker": "Una città la cui storia è scritta con il luppolo",
    "lead": "Žatec è una città il cui carattere è stato plasmato per secoli dalla coltivazione, dalla lavorazione e dal commercio del luppolo. La torre del municipio domina piazza Svobody; il centro storico conserva edifici e strutture industriali legati a questa attività. Nel sobborgo di Praga si trova un vasto complesso di antichi magazzini ed essiccatoi per il luppolo. Insieme ai campi coltivati dei dintorni, formano un eccezionale paesaggio culturale iscritto nella Lista del Patrimonio Mondiale UNESCO.",
    "support": "Esplora il centro storico di Žatec e il paesaggio del luppolo circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da fortezza altomedievale a capitale mondiale del luppolo",
    "story": "La posizione strategica sopra il fiume Ohře era abitata già nell’Alto Medioevo. La prima menzione scritta di Žatec risale al 1004 ed è contenuta nella cronaca di Tietmaro di Merseburgo. L’antico insediamento fortificato si sviluppò gradualmente in un importante centro amministrativo e commerciale del bacino dell’Ohře. Nel 1265 il re Přemysl Otakar II concesse alla città importanti privilegi, consolidandone il ruolo tra le città regie della Boemia. La storia di Žatec è strettamente legata al luppolo: il primo documento scritto relativo a un campo di luppolo locale risale al 1348 e nei secoli successivi la regione divenne una delle più importanti aree di coltivazione in Europa. Il boom del commercio del luppolo portò nell’Ottocento a una vasta modernizzazione e allo sviluppo del sobborgo di Praga, con edifici destinati all’essiccazione, allo stoccaggio, al confezionamento e al commercio. L’eccezionale valore del sito nasce dal rapporto tra la città storica e i campi rurali. Žatec e il paesaggio del luppolo di Saaz sono stati iscritti nella Lista del Patrimonio Mondiale UNESCO nel 2023. In città meritano una visita anche il Tempio del Luppolo e della Birra, con il Faro del Luppolo e l’orologio astronomico, e il Museo del Luppolo, che racconta l’evoluzione della coltivazione e della lavorazione.",
    "factLabel": "Lo sapevi?",
    "fact": "La prima testimonianza scritta di un campo di luppolo a Žatec risale al 1348. La tradizione locale supera i 700 anni.",
    "imageAlt": "Veduta dalla torre del municipio su piazza Svobody e sul centro storico di Žatec",
    "back": "Torna in Cechia"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Žatec – de hopstad, historische binnenstad en UNESCO-landschap | Europe Explorer",
    "description": "Ontdek Žatec, de koninklijke stad van de hop, met de stadhuistoren, de Hop- en BierTempel en het UNESCO-landschap van Saaz-hop.",
    "kicker": "Een stad waarvan de geschiedenis door hop is geschreven",
    "lead": "Žatec is een stad waarvan het karakter al eeuwenlang wordt gevormd door de teelt, verwerking en handel in hop. De stadhuistoren torent boven het Svobodyplein uit; in de historische binnenstad zijn gebouwen en industriële installaties uit de hophandel bewaard gebleven. In de wijk Praagse Voorstad ligt een omvangrijk geheel van voormalige hopmagazijnen en drooghuizen. Samen met de hopvelden in de omgeving vormen ze een uitzonderlijk cultuurlandschap op de Werelderfgoedlijst van UNESCO.",
    "support": "Ontdek de historische binnenstad van Žatec en het omliggende hoplandschap op de kaart van Europe Explorer.",
    "cta": "Verken op de kaart",
    "storyTitle": "Van vroegmiddeleeuwse burcht tot wereldcentrum van hop",
    "story": "De strategische plek boven de rivier de Ohře was al in de vroege middeleeuwen bewoond. De eerste schriftelijke vermelding van Žatec dateert uit 1004 en staat in de kroniek van Thietmar van Merseburg. De vroegmiddeleeuwse versterkte nederzetting groeide geleidelijk uit tot een belangrijk bestuurlijk en handelscentrum van het Ohře-bekken. In 1265 verleende koning Přemysl Otakar II de stad belangrijke privileges en bevestigde daarmee haar positie als koninklijke stad van Bohemen. De geschiedenis van Žatec is nauw verbonden met hop: het eerste schriftelijke bewijs van een lokale hopakker dateert uit 1348. In de eeuwen daarna groeide de regio uit tot een van Europa’s belangrijkste hopgebieden. De bloei van de Hopfenhandel leidde in de negentiende eeuw tot omvangrijke modernisering en de ontwikkeling van de Praagse Voorstad, met gebouwen voor het drogen, opslaan, verpakken en verhandelen van hop. Het bijzondere erfgoed bestaat juist uit de nauwe samenhang tussen de historische stad en de landelijke hopvelden. Žatec en het Saaz-hoplandschap werden in 2023 opgenomen op de Werelderfgoedlijst van UNESCO. In de stad zijn ook de Hop- en BierTempel, met de Hopvuurtoren en de hop-astronomische klok, en het Hopmuseum een bezoek waard.",
    "factLabel": "Wist je dat?",
    "fact": "De eerste schriftelijke vermelding van een hopakker in Žatec dateert uit 1348. De hoptraditie in de regio is meer dan 700 jaar oud.",
    "imageAlt": "Uitzicht vanaf de stadhuistoren over het Svobodyplein en de historische binnenstad van Žatec",
    "back": "Terug naar Tsjechië"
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
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' &&
    ['source_implemented', 'published'].includes(region.publication_status) &&
    region.source_file && region.route && region.supported_languages.includes(lang)
  const regionUrl = regionIsLinkable ? SITE + '/' + lang + region.route : null
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl }] : []),
    { '@type': 'ListItem', position: regionIsLinkable ? 3 : 2, name: 'Žatec', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Žatec', alternateName: ['Saaz'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústecký kraj, Czechia' }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 28px;color:#879aa8;font:11px 'DM Mono',monospace}.crumb a{color:#e4ad73;text-decoration:none;border-bottom:1px solid #e4ad7366;padding-bottom:2px}.crumb a:hover{text-decoration:underline}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:24px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span>${regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : ''}<span aria-current="page">Žatec</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Žatec</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
