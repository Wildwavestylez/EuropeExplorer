import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kralupy-nad-vltavou'
const NAME = 'Kralupy nad Vltavou'
const CENTER = { lat: '50.239722', lon: '14.310944', zoom: '16' }
const DESTINATION = { lat: 50.239722, lon: 14.310944 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Kralupy_nad_Vltavou%2C_Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg/1280px-Kralupy_nad_Vltavou%2C_Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kralupy_nad_Vltavou,_Palack%C3%A9ho_n%C3%A1m%C4%9Bst%C3%AD_a_kostel.jpg",
  "author": "ŠJů",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kralupy nad Vltavou – město, které vyrostlo s železnicí a Vltavou | Europe Explorer",
    "description": "Objevte Kralupy nad Vltavou: Masarykův most, novogotický kostel, lesopark Hostibejk a příběh města proměněného železnicí.",
    "kicker": "Město, které vyrostlo s železnicí",
    "lead": "Kralupy nad Vltavou se z malé vsi u vltavského brodu proměnily v moderní město železnice, průmyslu a mostů. Jejich příběh připomíná Masarykův most i klidnější výhledy z Hostibejku.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, nábřeží Vltavy i místa, která utvářela moderní tvář Kralup.",
    "cta": "Prozkoumat Kralupy na mapě",
    "storyTitle": "Od říční vsi k městu železnice",
    "story": "Kralupy nebyly odedávna městem, jaké známe dnes. První věrohodná písemná zmínka o vsi pochází z roku 1253, kdy ji král Václav I. daroval řádu Křižovníků s červenou hvězdou. Zlom přišel s železnicí: od roku 1851 se z malé obce stával důležitý dopravní uzel a spolu s tratěmi rostly továrny, rafinerie i nové čtvrti. Roku 1881 získaly Kralupy status městyse a v roce 1902 se staly městem. Po první světové válce spojil oba břehy Vltavy most T. G. Masaryka, jeden ze symbolů města. Moderní příběh však poznamenal také nálet 22. března 1945, který Kralupy těžce poškodil. Dnes nabízí jiný pohled lesopark Hostibejk s vyhlídkovým altánem. Podél řeky vede Dvořákova stezka směrem k Nelahozevsi, rodišti skladatele Antonína Dvořáka.",
    "factLabel": "Věděli jste?",
    "fact": "Kostel Nanebevzetí Panny Marie a sv. Václava byl postaven v letech 1894–1895; jeho věž dosahuje výšky 63 metrů.",
    "imageAlt": "Palackého náměstí a kostel Nanebevzetí Panny Marie a svatého Václava v Kralupech nad Vltavou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kralupy nad Vltavou – eine Stadt, gewachsen mit Eisenbahn und Moldau | Europe Explorer",
    "description": "Entdecken Sie Kralupy nad Vltavou: die Masaryk-Brücke, die neugotische Kirche, den Parkwald Hostibejk und die Geschichte einer Eisenbahnstadt.",
    "kicker": "Eine Stadt, gewachsen mit der Eisenbahn",
    "lead": "Aus einem kleinen Dorf am Moldauübergang wurde eine moderne Stadt der Eisenbahn, Industrie und Brücken. Die Masaryk-Brücke prägt bis heute das Bild von Kralupy.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Moldauufer und die Orte, die Kralupy geprägt haben.",
    "cta": "Kralupy auf der Karte entdecken",
    "storyTitle": "Vom Flussdorf zur Eisenbahnstadt",
    "story": "Kralupy war nicht immer die Stadt von heute. Die erste verlässliche Erwähnung stammt aus dem Jahr 1253, als König Wenzel I. das Dorf dem Kreuzherrenorden mit dem Roten Stern schenkte. Der Wandel begann mit der Eisenbahn: Seit 1851 wurde der Ort zum Verkehrsknoten, und mit den Bahnlinien wuchsen Fabriken, Raffinerien und neue Viertel. 1881 erhielt Kralupy den Status eines Marktfleckens, 1902 wurde es zur Stadt. Nach dem Ersten Weltkrieg verband die T.-G.-Masaryk-Brücke beide Moldauufer und wurde zum Wahrzeichen. Der Luftangriff am 22. März 1945 hinterließ schwere Zerstörungen. Heute bietet der bewaldete Hügel Hostibejk mit seinem Aussichtspavillon einen ruhigeren Blick. Der Dvořák-Weg führt am Fluss entlang nach Nelahozeves, dem Geburtsort des Komponisten Antonín Dvořák.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche Mariä Himmelfahrt und des heiligen Wenzel entstand 1894–1895; ihr Turm ist 63 Meter hoch.",
    "imageAlt": "Palacký-Platz und die Kirche Mariä Himmelfahrt und des heiligen Wenzel in Kralupy nad Vltavou",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kralupy nad Vltavou – a town shaped by the railway and the Vltava | Europe Explorer",
    "description": "Discover Kralupy nad Vltavou, from the Masaryk Bridge and neo-Gothic church to Hostibejk park and its railway-era history.",
    "kicker": "A town shaped by the railway",
    "lead": "Once a small riverside village, Kralupy nad Vltavou grew into a modern town of railways, industry and bridges. The Masaryk Bridge remains one of its defining landmarks.",
    "support": "Explore the historic centre, the Vltava riverfront and the places that shaped modern Kralupy on the Europe Explorer map.",
    "cta": "Explore Kralupy on the map",
    "storyTitle": "From riverside village to railway town",
    "story": "Kralupy was not always the town we see today. The first reliable written record dates from 1253, when King Wenceslas I granted the village to the Knights of the Cross with the Red Star. Its transformation began with the railway: from 1851, Kralupy grew into a transport hub, attracting factories, refineries and new neighbourhoods. It became a market town in 1881 and a town in 1902. After the First World War, the T. G. Masaryk Bridge connected both banks of the Vltava and became a local landmark. The air raid of 22 March 1945 left a deep scar on the town. Today, wooded Hostibejk hill offers a quieter perspective from its lookout pavilion. The Dvořák Trail follows the river towards nearby Nelahozeves, birthplace of composer Antonín Dvořák.",
    "factLabel": "Did you know?",
    "fact": "The Church of the Assumption of the Virgin Mary and St Wenceslas was built in 1894–1895; its tower stands 63 metres high.",
    "imageAlt": "Palacký Square and the Church of the Assumption of the Virgin Mary and St Wenceslas in Kralupy nad Vltavou",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kralupy nad Vltavou – una ciudad marcada por el ferrocarril y el Moldava | Europe Explorer",
    "description": "Descubre Kralupy nad Vltavou: el puente Masaryk, la iglesia neogótica, el parque Hostibejk y la historia de una ciudad ferroviaria.",
    "kicker": "Una ciudad nacida con el ferrocarril",
    "lead": "De una pequeña aldea junto al Moldava, Kralupy nad Vltavou pasó a ser una ciudad moderna de ferrocarriles, industria y puentes. El puente Masaryk sigue siendo uno de sus símbolos.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la ribera del Moldava y los lugares que dieron forma a Kralupy.",
    "cta": "Explorar Kralupy en el mapa",
    "storyTitle": "De aldea fluvial a ciudad ferroviaria",
    "story": "Kralupy no siempre fue la ciudad que conocemos hoy. La primera mención fiable del pueblo data de 1253, cuando el rey Wenceslao I lo entregó a la Orden de los Caballeros de la Cruz con Estrella Roja. Su transformación comenzó con el ferrocarril: desde 1851, se convirtió en un importante nudo de transporte, con fábricas, refinerías y nuevos barrios. Kralupy obtuvo el título de villa en 1881 y el de ciudad en 1902. Tras la Primera Guerra Mundial, el puente T. G. Masaryk unió ambas orillas del Moldava y se convirtió en un símbolo local. El bombardeo del 22 de marzo de 1945 causó enormes daños. Hoy, la colina de Hostibejk ofrece una vista tranquila desde su pabellón panorámico. El sendero Dvořák sigue el río hasta Nelahozeves, lugar natal del compositor Antonín Dvořák.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de la Asunción de la Virgen María y San Wenceslao se construyó entre 1894 y 1895; su torre mide 63 metros.",
    "imageAlt": "La plaza Palacký y la iglesia de la Asunción de la Virgen María y San Wenceslao en Kralupy nad Vltavou",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kralupy nad Vltavou – une ville façonnée par le rail et la Vltava | Europe Explorer",
    "description": "Découvrez Kralupy nad Vltavou : le pont Masaryk, l’église néogothique, le parc de Hostibejk et l’histoire d’une ville ferroviaire.",
    "kicker": "Une ville façonnée par le chemin de fer",
    "lead": "Ancien village au bord de la Vltava, Kralupy nad Vltavou est devenue une ville moderne de chemins de fer, d’industrie et de ponts. Le pont Masaryk en reste l’un des symboles.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les quais de la Vltava et les lieux qui ont façonné Kralupy.",
    "cta": "Explorer Kralupy sur la carte",
    "storyTitle": "Du village fluvial à la ville ferroviaire",
    "story": "Kralupy n’a pas toujours été la ville d’aujourd’hui. La première mention fiable du village date de 1253, lorsque le roi Venceslas Ier le donna aux Chevaliers de la Croix à l’étoile rouge. La transformation commença avec le chemin de fer : dès 1851, le village devint un nœud de transport, attirant usines, raffineries et nouveaux quartiers. Kralupy obtint le statut de bourg en 1881, puis celui de ville en 1902. Après la Première Guerre mondiale, le pont T. G. Masaryk relia les deux rives de la Vltava et devint un symbole local. Le bombardement du 22 mars 1945 causa d’immenses dégâts. Aujourd’hui, la colline boisée de Hostibejk offre une vue plus paisible depuis son pavillon. Le sentier Dvořák longe le fleuve vers Nelahozeves, village natal du compositeur Antonín Dvořák.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église de l’Assomption de la Vierge Marie et de saint Venceslas fut construite en 1894–1895 ; sa tour atteint 63 mètres.",
    "imageAlt": "La place Palacký et l’église de l’Assomption de la Vierge Marie et de saint Venceslas à Kralupy nad Vltavou",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kralupy nad Vltavou – una città plasmata dalla ferrovia e dalla Moldava | Europe Explorer",
    "description": "Scopri Kralupy nad Vltavou: il ponte Masaryk, la chiesa neogotica, il parco di Hostibejk e la storia della città ferroviaria.",
    "kicker": "Una città cresciuta con la ferrovia",
    "lead": "Da piccolo villaggio sul fiume, Kralupy nad Vltavou è diventata una città moderna di ferrovie, industria e ponti. Il ponte Masaryk resta uno dei suoi simboli.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, le rive della Moldava e i luoghi che hanno plasmato Kralupy.",
    "cta": "Esplora Kralupy sulla mappa",
    "storyTitle": "Da villaggio fluviale a città ferroviaria",
    "story": "Kralupy non è sempre stata la città di oggi. La prima testimonianza attendibile del villaggio risale al 1253, quando il re Venceslao I lo donò ai Cavalieri della Croce con la Stella Rossa. La trasformazione iniziò con la ferrovia: dal 1851 il centro divenne un importante nodo di trasporto, attirando fabbriche, raffinerie e nuovi quartieri. Nel 1881 Kralupy ottenne il titolo di borgo e nel 1902 quello di città. Dopo la Prima guerra mondiale, il ponte T. G. Masaryk collegò le rive della Moldava e divenne un simbolo locale. Il bombardamento del 22 marzo 1945 lasciò una ferita profonda. Oggi la collina boscosa di Hostibejk offre una vista più tranquilla dal suo belvedere. Il sentiero Dvořák segue il fiume verso Nelahozeves, paese natale di Antonín Dvořák.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa dell’Assunzione di Maria e di San Venceslao fu costruita nel 1894–1895; la sua torre è alta 63 metri.",
    "imageAlt": "Piazza Palacký e la chiesa dell’Assunzione di Maria e di San Venceslao a Kralupy nad Vltavou",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kralupy nad Vltavou – een stad gevormd door spoorwegen en de Moldau | Europe Explorer",
    "description": "Ontdek Kralupy nad Vltavou: de Masarykbrug, de neogotische kerk, het Hostibejk-park en de geschiedenis van een spoorwegstad.",
    "kicker": "Een stad gevormd door de spoorweg",
    "lead": "Wat begon als een klein dorp aan de Moldau groeide uit tot een moderne stad van spoorwegen, industrie en bruggen. De Masarykbrug is nog altijd een herkenningspunt van Kralupy.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum, de Moldau-oever en de plekken die Kralupy hebben gevormd.",
    "cta": "Ontdek Kralupy op de kaart",
    "storyTitle": "Van rivierdorp tot spoorwegstad",
    "story": "Kralupy was niet altijd de stad van nu. De eerste betrouwbare vermelding van het dorp dateert uit 1253, toen koning Wenceslaus I het schonk aan de Kruisheren met de Rode Ster. De grote verandering begon met de spoorweg: vanaf 1851 groeide Kralupy uit tot een belangrijk vervoersknooppunt, met fabrieken, raffinaderijen en nieuwe wijken. In 1881 kreeg het de status van marktplaats en in 1902 werd het een stad. Na de Eerste Wereldoorlog verbond de T. G. Masarykbrug beide oevers van de Moldau en werd een herkenningsteken. Het bombardement van 22 maart 1945 liet diepe sporen na. Tegenwoordig biedt de groene heuvel Hostibejk met zijn uitkijkpaviljoen een rustiger perspectief. Het Dvořákpad volgt de rivier naar Nelahozeves, de geboorteplaats van Antonín Dvořák.",
    "factLabel": "Wist je dat?",
    "fact": "De Kerk van Maria-Tenhemelopneming en Sint-Wenceslaus werd gebouwd in 1894–1895; de toren is 63 meter hoog.",
    "imageAlt": "Het Palackýplein en de Kerk van Maria-Tenhemelopneming en Sint-Wenceslaus in Kralupy nad Vltavou",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Kralupy', 'Kralup an der Moldau'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-kralupy-nad-vltavou')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
