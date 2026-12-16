import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/terra-mystica-terra-montana'
const DESTINATION_ID = 'at-terra-mystica-terra-montana'
const CENTER = { lat: '46.6289', lon: '13.64863', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Terra_Mystica_Museum%2C_ehemals_Antonischacht_%28Bad_Bleiberg%29%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Terra_Mystica_Museum,_ehemals_Antonischacht_(Bad_Bleiberg),_Kärnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5312,
  height: 3562
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  cs: {
    locale: 'cs_AT',
    name: 'Terra Mystica a Terra Montana',
    title: 'Terra Mystica a Terra Montana – hornický svět pod Bad Bleibergem | Europe Explorer',
    description: 'Objevte dvě návštěvnické doly v Bad Bleibergu: podzemní svět Terra Mystica, důlní vláček Terra Montana a dědictví korutanských horníků.',
    kicker: 'Dvě důlní expozice, jeden příběh hornického údolí',
    lead: 'Pod korutanským údolím Bad Bleiberg se otevírá svět starých štol, důlních strojů a hornických tradic. Terra Mystica a Terra Montana ukazují dvě odlišné tváře života pod horou.',
    support: 'Na mapě Europe Exploreru najdete polohu obou expozic v Bad Bleibergu i další místa spojená s hornickou historií Korutan.',
    cta: 'Najít důlní expozice na mapě',
    storyTitle: 'Dvě podoby života pod horou',
    story: 'V údolí Bad Bleiberg se po staletí dobývalo olovo a zinek. Hornictví formovalo krajinu i každodenní život; jeho tradice se dochovala v jazyce a zvycích zdejších havířů. Po ukončení těžby v roce 1993 dostala část podzemního systému nový účel. Terra Mystica představuje svět pod horou pomocí multimediálních scén a sedmi tematických částí. Vstup vede po 68 metrů dlouhé hornické skluzavce, případně schodištěm či výtahem. Terra Montana přibližuje práci v dole: podzemní vláček míří do dvoukilometrového okruhu se čtrnácti stanovišti o vývoji těžebních postupů a důlních strojů. Obě expozice vyprávějí dvě stránky stejného příběhu – geologické bohatství hory a lidi, kteří v ní pracovali. Bleiberger Knappenkultur byla roku 2010 zapsána do rakouského seznamu nehmotného kulturního dědictví.',
    factLabel: 'Věděli jste?',
    fact: 'Bleiberger Knappenkultur, tradice a společenské praktiky místních horníků, byla roku 2010 zapsána do rakouského seznamu nehmotného kulturního dědictví.',
    imageAlt: 'Budova návštěvnického dolu Terra Mystica v Bad Bleibergu s horským zázemím.',
    visitTitle: 'Návštěva podzemního světa',
    visitText: 'V podzemí se drží stálá teplota přibližně 8 až 9 °C. Hodí se teplé oblečení a pevná obuv; časy prohlídek Terra Mystica a Terra Montana se během roku liší. Před cestou si ověřte aktuální provoz přímo u provozovatele.',
    officialLabel: 'Oficiální informace a prohlídky',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_AT',
    name: 'Terra Mystica und Terra Montana',
    title: 'Terra Mystica und Terra Montana – Schaubergwerke in Bad Bleiberg | Europe Explorer',
    description: 'Entdecken Sie die beiden Schaubergwerke in Bad Bleiberg: die unterirdische Erlebniswelt Terra Mystica, die Grubenbahn Terra Montana und Kärntens Bergbautradition.',
    kicker: 'Zwei Schaubergwerke und die Geschichte eines Bergbautals',
    lead: 'Unter dem Kärntner Hochtal Bad Bleiberg öffnet sich eine Welt aus alten Stollen, Bergbaumaschinen und Knappentradition. Terra Mystica und Terra Montana zeigen zwei unterschiedliche Seiten des Lebens unter Tage.',
    support: 'Auf der Europe-Explorer-Karte finden Sie beide Schaubergwerke in Bad Bleiberg und weitere Orte der Kärntner Bergbaugeschichte.',
    cta: 'Schaubergwerke auf der Karte finden',
    storyTitle: 'Zwei Perspektiven auf das Leben im Berg',
    story: 'Im Hochtal von Bad Bleiberg wurde über Jahrhunderte Blei und Zink gewonnen. Der Bergbau prägte Landschaft und Alltag; seine Tradition lebt in der Knappenkultur weiter. Nach dem Ende des Abbaus 1993 erhielt ein Teil des Stollensystems eine neue Aufgabe. Terra Mystica zeigt die Unterwelt mit multimedialen Inszenierungen und sieben Themenbereichen. Der Einstieg führt über eine 68 Meter lange Bergmannsrutsche, alternativ über Treppen oder Lift. Terra Montana widmet sich der Arbeit unter Tage: Eine Grubenbahn bringt Besucher auf einen zwei Kilometer langen Rundkurs mit 14 Stationen zur Entwicklung von Abbaumethoden und Bergbautechnik. Gemeinsam erzählen die Schaubergwerke vom Erz im Berg und den Menschen, die es gewannen.',
    factLabel: 'Schon gewusst?',
    fact: 'Die Bleiberger Knappenkultur wurde 2010 in Österreichs Verzeichnis des immateriellen Kulturerbes aufgenommen.',
    imageAlt: 'Das Besucherbergwerk Terra Mystica in Bad Bleiberg mit dem markanten Gebäude am Antonischacht.',
    visitTitle: 'Ein Besuch unter Tage',
    visitText: 'Unter Tage herrschen ganzjährig etwa 8 bis 9 °C. Warme Kleidung und festes Schuhwerk sind empfehlenswert. Die Führungszeiten von Terra Mystica und Terra Montana unterscheiden sich je nach Jahreszeit; bitte prüfen Sie die aktuellen Angaben beim Betreiber.',
    officialLabel: 'Offizielle Informationen und Führungen',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_AT',
    name: 'Terra Mystica and Terra Montana',
    title: 'Terra Mystica and Terra Montana – show mines in Bad Bleiberg | Europe Explorer',
    description: 'Explore the two visitor mines in Bad Bleiberg: Terra Mystica’s underground world, the Terra Montana mine railway and Carinthia’s mining heritage.',
    kicker: 'Two show mines, one valley shaped by mining',
    lead: 'Beneath Carinthia’s Bad Bleiberg valley lies a world of historic galleries, mining machinery and miners’ traditions. Terra Mystica and Terra Montana reveal two different sides of life underground.',
    support: 'Find both visitor mines in Bad Bleiberg and other places connected with Carinthia’s mining history on the Europe Explorer map.',
    cta: 'Find the show mines on the map',
    storyTitle: 'Two views of life beneath the mountain',
    story: 'For centuries, lead and zinc mining shaped the high valley of Bad Bleiberg. It influenced the landscape and daily life, leaving traditions in miners’ language and customs. When mining ended in 1993, parts of the underground network found a new purpose. Terra Mystica presents the world beneath the mountain through multimedia scenes and seven themed sections. Visitors enter by a 68-metre miners’ slide, or can use stairs or a lift. Terra Montana focuses on miners’ work: an underground railway leads to a two-kilometre circuit with 14 stations showing extraction methods and machinery. Together, the two show mines tell one story from two angles—the mineral wealth of the mountain and the people who worked there.',
    factLabel: 'Did you know?',
    fact: 'In 2010, Bleiberg’s miners’ culture was included in Austria’s national inventory of intangible cultural heritage.',
    imageAlt: 'The Terra Mystica visitor mine building at the former Antonischacht in Bad Bleiberg.',
    visitTitle: 'A visit beneath the surface',
    visitText: 'The underground temperature remains around 8 to 9 °C throughout the year. Warm clothing and sturdy footwear are recommended. Tour schedules for Terra Mystica and Terra Montana vary by season, so check the operator’s current information before travelling.',
    officialLabel: 'Official visitor information and tours',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_AT',
    name: 'Terra Mystica y Terra Montana',
    title: 'Terra Mystica y Terra Montana – minas visitables en Bad Bleiberg | Europe Explorer',
    description: 'Descubre las dos minas visitables de Bad Bleiberg: el mundo subterráneo de Terra Mystica, el tren minero de Terra Montana y la tradición minera de Carintia.',
    kicker: 'Dos minas visitables, un valle marcado por la minería',
    lead: 'Bajo el valle carintio de Bad Bleiberg se extiende un mundo de galerías históricas, maquinaria minera y tradiciones de los mineros. Terra Mystica y Terra Montana muestran dos facetas distintas de la vida subterránea.',
    support: 'Localiza ambas minas visitables de Bad Bleiberg y otros lugares ligados a la historia minera de Carintia en el mapa de Europe Explorer.',
    cta: 'Encontrar las minas en el mapa',
    storyTitle: 'Dos miradas a la vida bajo la montaña',
    story: 'Durante siglos, la extracción de plomo y zinc dio forma al valle de Bad Bleiberg. La minería transformó el paisaje y la vida cotidiana; su legado pervive en las costumbres de los mineros. Tras el cierre en 1993, parte de la red subterránea encontró un nuevo uso. Terra Mystica presenta el mundo bajo la montaña mediante escenas multimedia y siete espacios temáticos. La entrada puede hacerse por un tobogán minero de 68 metros, o por escaleras y ascensor. Terra Montana muestra el trabajo en la mina: un tren subterráneo recorre dos kilómetros con catorce estaciones sobre métodos de extracción y maquinaria. Juntas, ambas minas visitables cuentan la historia del mineral y de quienes trabajaron en la montaña.',
    factLabel: '¿Sabías que…?',
    fact: 'En 2010, la cultura minera de Bleiberg se incorporó al inventario nacional austríaco del patrimonio cultural inmaterial.',
    imageAlt: 'Edificio de acceso a la mina visitable Terra Mystica en Bad Bleiberg.',
    visitTitle: 'Una visita bajo tierra',
    visitText: 'La temperatura subterránea se mantiene entre 8 y 9 °C durante todo el año. Se recomienda llevar ropa de abrigo y calzado resistente. Los horarios de las visitas a Terra Mystica y Terra Montana cambian según la temporada; consulta la información actual del operador antes de viajar.',
    officialLabel: 'Información oficial para visitantes y visitas guiadas',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_AT',
    name: 'Terra Mystica et Terra Montana',
    title: 'Terra Mystica et Terra Montana – mines-musées à Bad Bleiberg | Europe Explorer',
    description: 'Découvrez les deux mines-musées de Bad Bleiberg : le monde souterrain de Terra Mystica, le train minier de Terra Montana et le patrimoine minier de Carinthie.',
    kicker: 'Deux mines-musées dans une vallée façonnée par la mine',
    lead: 'Sous la vallée carinthienne de Bad Bleiberg s’étend un monde de galeries anciennes, de machines minières et de traditions ouvrières. Terra Mystica et Terra Montana présentent deux facettes de la vie souterraine.',
    support: 'Repérez les deux mines-musées de Bad Bleiberg et d’autres lieux liés à l’histoire minière de Carinthie sur la carte Europe Explorer.',
    cta: 'Trouver les mines sur la carte',
    storyTitle: 'Deux regards sur la vie sous la montagne',
    story: 'Pendant des siècles, l’extraction du plomb et du zinc a façonné la vallée de Bad Bleiberg. La mine a marqué le paysage et la vie quotidienne ; son héritage demeure dans les coutumes des mineurs. Après l’arrêt de l’exploitation en 1993, une partie des galeries a trouvé une nouvelle vocation. Terra Mystica fait découvrir le monde souterrain avec des mises en scène multimédias et sept espaces thématiques. L’entrée s’effectue par un toboggan de mineur de 68 mètres, ou par des escaliers et un ascenseur. Terra Montana présente le travail des mineurs : un train souterrain parcourt deux kilomètres et dessert quatorze stations sur les techniques et les machines d’extraction. Ensemble, les deux mines-musées racontent l’histoire du minerai et des personnes qui l’ont extrait.',
    factLabel: 'Le saviez-vous ?',
    fact: 'En 2010, la culture minière de Bleiberg a intégré l’inventaire national autrichien du patrimoine culturel immatériel.',
    imageAlt: 'Le bâtiment d’accueil de la mine-musée Terra Mystica à Bad Bleiberg.',
    visitTitle: 'Une visite sous la montagne',
    visitText: 'La température dans les galeries reste autour de 8 à 9 °C toute l’année. Prévoyez des vêtements chauds et de bonnes chaussures. Les horaires des visites de Terra Mystica et Terra Montana varient selon la saison ; vérifiez les informations actuelles auprès de l’exploitant.',
    officialLabel: 'Informations officielles et visites guidées',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_AT',
    name: 'Terra Mystica e Terra Montana',
    title: 'Terra Mystica e Terra Montana – miniere visitabili a Bad Bleiberg | Europe Explorer',
    description: 'Scopri le due miniere visitabili di Bad Bleiberg: il mondo sotterraneo di Terra Mystica, il trenino di Terra Montana e la tradizione mineraria della Carinzia.',
    kicker: 'Due miniere visitabili, una valle segnata dal lavoro minerario',
    lead: 'Sotto la valle carinziana di Bad Bleiberg si apre un mondo di gallerie storiche, macchinari minerari e tradizioni dei minatori. Terra Mystica e Terra Montana raccontano due aspetti diversi della vita sotterranea.',
    support: 'Sulla mappa di Europe Explorer puoi trovare entrambe le miniere visitabili di Bad Bleiberg e altri luoghi legati alla storia mineraria della Carinzia.',
    cta: 'Trova le miniere sulla mappa',
    storyTitle: 'Due prospettive sulla vita sotto la montagna',
    story: 'Per secoli l’estrazione di piombo e zinco ha segnato l’alta valle di Bad Bleiberg. La miniera ha modellato il paesaggio e la vita quotidiana; la sua eredità sopravvive nelle usanze dei minatori. Dopo la chiusura nel 1993, una parte della rete sotterranea ha trovato una nuova funzione. Terra Mystica racconta il mondo sotto la montagna con scenografie multimediali e sette aree tematiche. L’ingresso avviene attraverso uno scivolo minerario lungo 68 metri, oppure tramite scale e ascensore. Terra Montana mostra il lavoro in miniera: un trenino sotterraneo percorre due chilometri con quattordici stazioni sui metodi e i macchinari di estrazione. Insieme, le due miniere-museo raccontano le ricchezze minerarie e le persone che vi lavoravano.',
    factLabel: 'Lo sapevi?',
    fact: 'Nel 2010 la cultura mineraria di Bleiberg è stata inserita nell’inventario austriaco del patrimonio culturale immateriale.',
    imageAlt: 'L’edificio di accesso alla miniera visitabile Terra Mystica a Bad Bleiberg.',
    visitTitle: 'Una visita nel sottosuolo',
    visitText: 'Nelle gallerie la temperatura resta intorno agli 8–9 °C durante tutto l’anno. Sono consigliati abiti caldi e scarpe robuste. Gli orari delle visite a Terra Mystica e Terra Montana cambiano secondo la stagione: verifica le informazioni aggiornate prima della partenza.',
    officialLabel: 'Informazioni ufficiali e visite guidate',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_AT',
    name: 'Terra Mystica en Terra Montana',
    title: 'Terra Mystica en Terra Montana – bezoekersmijnen in Bad Bleiberg | Europe Explorer',
    description: 'Ontdek de twee bezoekersmijnen in Bad Bleiberg: de ondergrondse wereld van Terra Mystica, de mijntrein van Terra Montana en het mijnbouwerfgoed van Karinthië.',
    kicker: 'Twee bezoekersmijnen in een dal gevormd door mijnbouw',
    lead: 'Onder het Karinthische dal van Bad Bleiberg ligt een wereld van historische gangen, mijnmachines en mijnwerkerstradities. Terra Mystica en Terra Montana laten twee kanten van het leven onder de grond zien.',
    support: 'Vind beide bezoekersmijnen in Bad Bleiberg en andere plaatsen uit de mijnbouwgeschiedenis van Karinthië op de Europe Explorer-kaart.',
    cta: 'Vind de mijnen op de kaart',
    storyTitle: 'Twee blikken op het leven onder de berg',
    story: 'Eeuwenlang bepaalde de winning van lood en zink het dal van Bad Bleiberg. De mijnbouw vormde het landschap en het dagelijks leven; de traditie leeft voort in gebruiken van mijnwerkers. Nadat de mijnbouw in 1993 eindigde, kreeg een deel van het gangenstelsel een nieuwe bestemming. Terra Mystica toont de ondergrondse wereld met multimediale scènes en zeven thematische onderdelen. De afdaling begint met een 68 meter lange mijnwerkersglijbaan; trappen en een lift zijn alternatieven. Terra Montana belicht het werk onder de grond: een mijntrein rijdt twee kilometer langs veertien stations over winningsmethoden en mijnmachines. Samen vertellen de twee bezoekersmijnen over de minerale rijkdom van de berg en de mensen die er werkten.',
    factLabel: 'Wist je dat?',
    fact: 'In 2010 werd de mijnwerkerscultuur van Bleiberg opgenomen in de Oostenrijkse inventaris van immaterieel cultureel erfgoed.',
    imageAlt: 'Het bezoekersgebouw van de Terra Mystica-mijn bij de voormalige Antonischacht in Bad Bleiberg.',
    visitTitle: 'Een bezoek onder de grond',
    visitText: 'Ondergronds blijft de temperatuur het hele jaar rond 8 à 9 °C. Warme kleding en stevige schoenen zijn aan te raden. De rondleidingen van Terra Mystica en Terra Montana verschillen per seizoen; controleer voor vertrek de actuele informatie bij de exploitant.',
    officialLabel: 'Officiële bezoekersinformatie en rondleidingen',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Museum',
      name: t.name,
      alternateName: ['Schaubergwerke Terra Mystica & Terra Montana', 'Terra Mystica show mine', 'Terra Montana show mine'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.6289, longitude: 13.64863 },
      address: { '@type': 'PostalAddress', streetAddress: 'Antoniweg 5', postalCode: '9530', addressLocality: 'Bad Bleiberg', addressCountry: 'AT' },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://www.terra-mystica.at/', 'https://www.visitvillach.at/en/terra-mystica-and-terra-montana.html', 'https://www.unesco.at/en/culture/intangible-cultural-heritage/inventory/element/mining-culture-in-bleiberg']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d;text-decoration:none}.visit a:hover{text-decoration:underline}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '<section class="visit"><div class="visit-inner"><h2>' + escapeHtml(t.visitTitle) + '</h2><p>' + escapeHtml(t.visitText) + '</p><p><a href="https://www.terra-mystica.at/" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a></p><p>Antoniweg 5, 9530 Bad Bleiberg · +43 4244 2255</p></div></section>',
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
