import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/dobris'
const NAME = 'Dobříš'
// Historical details checked against the municipal heritage documents, NPÚ and the chateau's official history.
const CENTER = { lat: '49.78135', lon: '14.17875', zoom: '16' }
const DESTINATION = { lat: 49.78135, lon: 14.17875 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dob%C5%99%C3%AD%C5%A1_-_z%C3%A1mek.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Dob%C5%99%C3%AD%C5%A1_-_z%C3%A1mek.jpg',
  author: 'P.matel',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Licensing'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Dobříš – rokokový zámek, francouzská zahrada a příběhy Brd | Europe Explorer",
    "description": "Objevte Dobříš: rokokový zámek Colloredo-Mannsfeld, francouzský a anglický park, hrad Vargač i židovské dědictví.",
    "kicker": "Rokoková elegance na prahu Brd",
    "lead": "Dobříš spojuje výpravný rokokový zámek s francouzskou zahradou, pozůstatky středověkého hradu Vargač i příběhy města na staré obchodní cestě. Za historickými fasádami začíná krajina Brd.",
    "support": "Prozkoumejte zámek, parky, kostely, židovský hřbitov i historické centrum Dobříše na mapě Europe Exploreru.",
    "cta": "Prozkoumat Dobříš na mapě",
    "storyTitle": "Od královského dvorce k rokokovému sídlu",
    "story": "Dobříš je písemně doložena roku 1252 a o rok později se připomíná jako královský dvorec. Její poloha na staré cestě z Prahy směrem k Příbrami a uprostřed rozsáhlých lesů přála panovnickému lovu. Středověký hrad Vargač střežil zdejší panství; po požáru roku 1720 byl upraven na sýpku a jeho mohutný palác dodnes stojí nad Huťským rybníkem. Jinou podobu města vytvořil zámek, který získali Mansfeldové roku 1630. Po dalším požáru jej Jindřich Pavel Mansfeld v letech 1745–1765 přestavěl do dnešní rokokové podoby. Francouzská zahrada s oranžerií navazuje na rozsáhlý anglický park. Naproti zámku stojí kostel Nejsvětější Trojice z let 1791–1797; na návrší za městem připomíná starší dějiny kostel Povýšení sv. Kříže. Dobříš uchovává také židovský hřbitov založený před polovinou 17. století. Nedaleká Strž ve Staré Huti pak spojuje zdejší kraj s Karlem Čapkem, který tu s Olgou Scheinpflugovou pobýval od roku 1935.",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Dobříš se po restituci roku 1998 vrátil rodině Colloredo-Mannsfeld. Francouzský park má přibližně 2 hektary, navazující anglický park asi 30 hektarů.",
    "imageAlt": "Rokokový zámek Dobříš s výraznou hlavní fasádou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Dobříš – Rokokoschloss, französischer Garten und Geschichten aus dem Brdy-Gebirge | Europe Explorer",
    "description": "Entdecken Sie Dobříš mit dem Rokokoschloss Colloredo-Mannsfeld, den Schlossparks, der Burg Vargač und jüdischem Erbe.",
    "kicker": "Rokoko-Eleganz am Rand des Brdy-Gebirges",
    "lead": "Dobříš verbindet ein prachtvolles Rokokoschloss und einen französischen Garten mit den Spuren der mittelalterlichen Burg Vargač und einer alten Handelsroute. Hinter den historischen Fassaden beginnt die Landschaft des Brdy-Gebirges.",
    "support": "Entdecken Sie Schloss, Parks, Kirchen, den jüdischen Friedhof und die historische Stadtmitte von Dobříš auf der Europe-Explorer-Karte.",
    "cta": "Dobříš auf der Karte entdecken",
    "storyTitle": "Vom königlichen Hof zum Rokokositz",
    "story": "Dobříš ist erstmals 1252 schriftlich belegt; ein Jahr später wird der Ort als königlicher Hof erwähnt. Seine Lage an der alten Straße von Prag Richtung Příbram und inmitten ausgedehnter Wälder machte ihn für die königliche Jagd attraktiv. Die mittelalterliche Burg Vargač bewachte das Gebiet. Nach einem Brand im Jahr 1720 wurde ihr mächtiger Palast zum Speicher umgebaut und steht bis heute über dem Huťský-Teich. Eine andere Epoche prägt das Schloss, das die Familie Mansfeld 1630 erwarb. Nach einem weiteren Brand ließ Heinrich Paul von Mansfeld es zwischen 1745 und 1765 in seine heutige Rokokoform umbauen. Der französische Garten mit Orangerie geht in einen weitläufigen englischen Landschaftspark über. Gegenüber dem Schloss steht die Dreifaltigkeitskirche aus den Jahren 1791 bis 1797; auf einer Anhöhe erinnert die Kreuzerhöhungskirche an die ältere Geschichte des Ortes. Auch der jüdische Friedhof, der vor der Mitte des 17. Jahrhunderts angelegt wurde, gehört zum Erbe der Stadt. Im nahen Strž in Stará Huť verbrachte Karel Čapek ab 1935 Zeit mit Olga Scheinpflugová.",
    "factLabel": "Schon gewusst?",
    "fact": "Nach der Restitution von 1998 kehrte Schloss Dobříš in den Besitz der Familie Colloredo-Mannsfeld zurück. Der französische Garten umfasst etwa zwei Hektar, der englische Park rund 30 Hektar.",
    "imageAlt": "Rokokoschloss Dobříš mit seiner markanten Hauptfassade",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Dobříš – a Rococo chateau, French garden and stories from the Brdy Hills | Europe Explorer",
    "description": "Discover Dobříš, its Colloredo-Mannsfeld Rococo chateau, formal gardens, the medieval Vargač castle and Jewish heritage.",
    "kicker": "Rococo elegance on the edge of the Brdy Hills",
    "lead": "Dobříš brings together an ornate Rococo chateau and French garden, the remains of medieval Vargač Castle and the story of a town on an old trade route. Beyond its historic façades lie the wooded Brdy Hills.",
    "support": "Explore the chateau, gardens, churches, Jewish cemetery and historic centre of Dobříš on the Europe Explorer map.",
    "cta": "Explore Dobříš on the map",
    "storyTitle": "From royal estate to a Rococo residence",
    "story": "Dobříš is first recorded in writing in 1252 and is mentioned a year later as a royal manor. Its position on an old route from Prague towards Příbram, amid extensive forests, made it a suitable base for royal hunting. The medieval castle of Vargač guarded the estate; after a fire in 1720, its massive palace was converted into a granary and still stands above Huťský Pond. A different chapter belongs to the chateau, acquired by the Mansfeld family in 1630. Following another fire, Heinrich Paul of Mansfeld rebuilt it between 1745 and 1765 in the Rococo form seen today. The French garden and orangery open onto a large English landscape park. Opposite the chateau stands the Church of the Holy Trinity, built between 1791 and 1797; on a rise beyond the centre, the Church of the Exaltation of the Holy Cross recalls an older settlement. Dobříš also preserves a Jewish cemetery founded before the middle of the seventeenth century. Nearby Strž, in Stará Huť, connects the landscape with writer Karel Čapek, who lived there with Olga Scheinpflugová from 1935.",
    "factLabel": "Did you know?",
    "fact": "Dobříš Chateau returned to the Colloredo-Mannsfeld family in 1998. The French garden covers about two hectares, while the adjoining English park extends across roughly 30 hectares.",
    "imageAlt": "Rococo Dobříš Chateau with its distinctive main façade",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Dobříš – palacio rococó, jardín francés e historias de las colinas de Brdy | Europe Explorer",
    "description": "Descubre Dobříš, su palacio rococó de los Colloredo-Mannsfeld, sus jardines, el castillo medieval de Vargač y su legado judío.",
    "kicker": "Elegancia rococó a las puertas de las colinas de Brdy",
    "lead": "Dobříš reúne un palacio rococó con jardín francés, los vestigios del castillo medieval de Vargač y la memoria de una antigua ruta comercial. Más allá de sus fachadas históricas comienza el paisaje boscoso de Brdy.",
    "support": "Explora el palacio, los jardines, las iglesias, el cementerio judío y el centro histórico de Dobříš en el mapa de Europe Explorer.",
    "cta": "Explorar Dobříš en el mapa",
    "storyTitle": "De residencia real a palacio rococó",
    "story": "Dobříš aparece documentada por primera vez en 1252 y al año siguiente figura como residencia real. Su posición en una antigua ruta desde Praga hacia Příbram, rodeada de extensos bosques, favoreció la caza de los monarcas. El castillo medieval de Vargač protegía el señorío; tras un incendio en 1720, su imponente palacio fue transformado en granero y aún se alza sobre el estanque Huťský. Otra etapa está representada por el palacio, adquirido por la familia Mansfeld en 1630. Después de otro incendio, Heinrich Paul de Mansfeld lo reconstruyó entre 1745 y 1765 con el aspecto rococó actual. El jardín francés y la orangerie enlazan con un amplio parque inglés. Frente al palacio se encuentra la iglesia de la Santísima Trinidad, construida entre 1791 y 1797; en una colina cercana, la iglesia de la Exaltación de la Santa Cruz recuerda un asentamiento más antiguo. Dobříš conserva también un cementerio judío fundado antes de mediados del siglo XVII. En la cercana Strž, en Stará Huť, vivió el escritor Karel Čapek con Olga Scheinpflugová desde 1935.",
    "factLabel": "¿Sabías que…?",
    "fact": "El palacio de Dobříš regresó a la familia Colloredo-Mannsfeld en 1998. El jardín francés ocupa unas dos hectáreas y el parque inglés contiguo se extiende por aproximadamente treinta.",
    "imageAlt": "Palacio rococó de Dobříš con su característica fachada principal",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Dobříš – château rococo, jardin français et récits des collines de Brdy | Europe Explorer",
    "description": "Découvrez Dobříš, son château rococo des Colloredo-Mannsfeld, ses jardins, le château médiéval de Vargač et son patrimoine juif.",
    "kicker": "L’élégance rococo aux portes des collines de Brdy",
    "lead": "Dobříš associe un château rococo et un jardin à la française aux vestiges du château médiéval de Vargač et à l’histoire d’une ancienne route commerciale. Au-delà des façades historiques s’étendent les forêts de Brdy.",
    "support": "Explorez le château, les jardins, les églises, le cimetière juif et le centre historique de Dobříš sur la carte Europe Explorer.",
    "cta": "Explorer Dobříš sur la carte",
    "storyTitle": "Du domaine royal à la résidence rococo",
    "story": "Dobříš est mentionnée pour la première fois en 1252 et apparaît l’année suivante comme domaine royal. Sa position sur l’ancienne route de Prague vers Příbram, au milieu de vastes forêts, favorisait les chasses des souverains. Le château médiéval de Vargač protégeait le domaine ; après un incendie en 1720, son imposant palais fut transformé en grenier et domine encore l’étang Huťský. Une autre époque est incarnée par le château acquis par la famille Mansfeld en 1630. Après un nouvel incendie, Heinrich Paul de Mansfeld le fit reconstruire entre 1745 et 1765 dans le style rococo actuel. Le jardin à la française et l’orangerie s’ouvrent sur un vaste parc à l’anglaise. En face se trouve l’église de la Sainte-Trinité, édifiée entre 1791 et 1797 ; sur une hauteur, l’église de l’Exaltation de la Sainte-Croix rappelle un établissement plus ancien. Dobříš conserve aussi un cimetière juif fondé avant le milieu du XVIIe siècle. À Strž, près de Stará Huť, l’écrivain Karel Čapek séjourna avec Olga Scheinpflugová à partir de 1935.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Dobříš est revenu à la famille Colloredo-Mannsfeld en 1998. Le jardin à la française couvre environ deux hectares et le parc à l’anglaise voisin près de trente hectares.",
    "imageAlt": "Château rococo de Dobříš et sa façade principale caractéristique",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Dobříš – castello rococò, giardino alla francese e storie dei monti Brdy | Europe Explorer",
    "description": "Scopri Dobříš, il castello rococò dei Colloredo-Mannsfeld, i giardini, il castello medievale di Vargač e il patrimonio ebraico.",
    "kicker": "Eleganza rococò alle porte dei monti Brdy",
    "lead": "Dobříš unisce un castello rococò con giardino alla francese, le tracce del castello medievale di Vargač e la storia di un’antica via commerciale. Oltre le facciate storiche si apre il paesaggio boscoso dei Brdy.",
    "support": "Esplora il castello, i giardini, le chiese, il cimitero ebraico e il centro storico di Dobříš sulla mappa di Europe Explorer.",
    "cta": "Esplora Dobříš sulla mappa",
    "storyTitle": "Da residenza reale a dimora rococò",
    "story": "Dobříš è attestata per la prima volta nel 1252 e l’anno seguente è citata come residenza reale. La sua posizione lungo un’antica strada da Praga verso Příbram, circondata da vaste foreste, favoriva le battute di caccia dei sovrani. Il castello medievale di Vargač proteggeva il territorio; dopo un incendio nel 1720, il suo imponente palazzo fu trasformato in granaio e domina ancora lo stagno Huťský. Un’altra epoca è rappresentata dal castello, acquistato dalla famiglia Mansfeld nel 1630. Dopo un ulteriore incendio, Heinrich Paul von Mansfeld lo ricostruì tra il 1745 e il 1765 nell’attuale stile rococò. Il giardino alla francese e l’orangerie si aprono su un vasto parco all’inglese. Di fronte al castello sorge la chiesa della Santissima Trinità, costruita tra il 1791 e il 1797; su un’altura vicina, la chiesa dell’Esaltazione della Santa Croce ricorda un insediamento più antico. Dobříš conserva anche un cimitero ebraico fondato prima della metà del XVII secolo. Nella vicina Strž, a Stará Huť, lo scrittore Karel Čapek soggiornò con Olga Scheinpflugová dal 1935.",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Dobříš è tornato alla famiglia Colloredo-Mannsfeld nel 1998. Il giardino alla francese misura circa due ettari, mentre il parco all’inglese adiacente si estende per circa trenta ettari.",
    "imageAlt": "Castello rococò di Dobříš con la sua caratteristica facciata principale",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Dobříš – rococokasteel, Franse tuin en verhalen uit het Brdygebergte | Europe Explorer",
    "description": "Ontdek Dobříš, het rococokasteel van Colloredo-Mannsfeld, de kasteeltuinen, het middeleeuwse Vargač en Joods erfgoed.",
    "kicker": "Rococo-elegantie aan de rand van het Brdygebergte",
    "lead": "Dobříš verbindt een rijk versierd rococokasteel en een Franse tuin met de resten van het middeleeuwse kasteel Vargač en de geschiedenis van een oude handelsroute. Achter de historische gevels begint het bosrijke Brdylandschap.",
    "support": "Ontdek het kasteel, de parken, kerken, Joodse begraafplaats en het historische centrum van Dobříš op de Europe Explorer-kaart.",
    "cta": "Ontdek Dobříš op de kaart",
    "storyTitle": "Van koninklijk domein tot rococoresidentie",
    "story": "Dobříš wordt voor het eerst schriftelijk vermeld in 1252 en geldt een jaar later als koninklijk domein. De ligging aan een oude route van Praag richting Příbram, midden in uitgestrekte bossen, maakte het gebied geschikt voor koninklijke jachtpartijen. Het middeleeuwse kasteel Vargač bewaakte het domein. Na een brand in 1720 werd het machtige paleis tot graanschuur verbouwd; het staat nog altijd boven de Huťský-vijver. Een andere periode wordt vertegenwoordigd door het kasteel, dat de familie Mansfeld in 1630 verwierf. Na een nieuwe brand liet Heinrich Paul von Mansfeld het tussen 1745 en 1765 herbouwen in de huidige rococostijl. De Franse tuin met oranjerie loopt over in een groot Engels landschapspark. Tegenover het kasteel staat de Drievuldigheidskerk uit 1791–1797; op een heuvel herinnert de Kerk van de Verheffing van het Heilig Kruis aan een oudere nederzetting. Dobříš bewaart ook een Joodse begraafplaats die vóór het midden van de zeventiende eeuw werd gesticht. In het nabijgelegen Strž bij Stará Huť verbleef schrijver Karel Čapek vanaf 1935 met Olga Scheinpflugová.",
    "factLabel": "Wist je dat?",
    "fact": "Kasteel Dobříš keerde in 1998 terug naar de familie Colloredo-Mannsfeld. De Franse tuin beslaat ongeveer twee hectare en het aangrenzende Engelse park circa dertig hectare.",
    "imageAlt": "Het rococokasteel van Dobříš met zijn kenmerkende voorgevel",
    "back": "Terug naar Europe Explorer"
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
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Bresnitz', 'Breznice'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-dobris')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/central-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="720" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
