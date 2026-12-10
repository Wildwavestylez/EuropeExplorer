import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/lovosice'
const NAME = 'Lovosice'
const CENTER = { lat: '50.51527', lon: '14.05109', zoom: '16' }
const DESTINATION = { lat: 50.5152742, lon: 14.0510895 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Lovosice%2C_Lovo%C5%A1%2C_pohled_na_m%C4%9Bsto_Lovosice.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lovosice,_Lovoš,_pohled_na_město_Lovosice.JPG',
  author: 'Aktron / Wikimedia Commons',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Lovosice – město na Labi pod vrchem Lovoš | Europe Explorer',
    description: 'Poznejte Lovosice na břehu Labe: barokní kostel sv. Václava, Pfannschmidtovu vilu, bitvu roku 1756 i výhledy z Lovoše.',
    kicker: 'Město mezi Labem, Lovošem a branou do Českého středohoří',
    lead: 'Lovosice leží na levém břehu Labe v krajině, kde se Polabí potkává s kuželovitými vrchy Českého středohoří. Nad městem se zvedá Lovoš a nedaleko začíná působivá Porta Bohemica.',
    support: 'Na mapě Europe Exploreru objevte historické centrum, nábřeží Labe, městské památky i místa, odkud se otevírá cesta do Českého středohoří.',
    cta: 'Prozkoumat Lovosice na mapě',
    storyTitle: 'Od staré obchodní osady k městu na labské cestě',
    factLabel: 'Věděli jste?',
    fact: 'U Lovosic se 1. října 1756 odehrála první velká bitva sedmileté války mezi pruským a rakouským vojskem.',
    imageAlt: 'Panoramatický pohled na Lovosice a labskou krajinu z vrchu Lovoš',
    back: 'Zpět na Europe Explorer',
    story: 'Lovosice mají historii starší, než by napovídala jejich dnešní průmyslová tvář. Archeologické nálezy dokládají význam zdejšího místa už v pravěku; první písemná zmínka pochází z roku 1143, kdy kníže Vladislav II. daroval ves premonstrátům ze Strahova. V 16. století zdejší tvrz postupně získala podobu renesančního zámku a roku 1600 povýšil Adam z Valdštejna Lovosice na město. Do evropských dějin vstoupily také bitvou z 1. října 1756, která zahájila vojenské střetnutí sedmileté války mezi Pruskem a Rakouskem. V 19. století přivedla železnice spojující Prahu s Drážďany průmysl i nové obyvatele. Připomínkou starší elegance zůstává barokní kostel sv. Václava z roku 1745 a Pfannschmidtova vila z roku 1887. Nad městem se zvedá Lovoš a nedaleká Porta Bohemica otevírá cestu do Českého středohoří.'
  },
  de: {
    locale: 'de_DE',
    title: 'Lovosice – die Elbestadt am Fuß des Lovoš | Europe Explorer',
    description: 'Entdecken Sie Lovosice an der Elbe: die Barockkirche St. Wenzel, die Pfannschmidt-Villa, die Schlacht von 1756 und den Berg Lovoš.',
    kicker: 'Zwischen Elbe, Lovoš und dem Tor zum Böhmischen Mittelgebirge',
    lead: 'Lovosice liegt am linken Elbufer, wo die Elbeniederung auf die markanten Kegelberge des Böhmischen Mittelgebirges trifft. Über der Stadt erhebt sich der Lovoš, nahe der eindrucksvollen Porta Bohemica.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Elbufer, historische Bauwerke und die Wege ins Böhmische Mittelgebirge.',
    cta: 'Lovosice auf der Karte entdecken',
    storyTitle: 'Von der alten Handelssiedlung zur Stadt an der Elbe',
    factLabel: 'Schon gewusst?',
    fact: 'Bei Lovosice fand am 1. Oktober 1756 die erste große Schlacht des Siebenjährigen Krieges zwischen Preußen und Österreich statt.',
    imageAlt: 'Panoramablick vom Berg Lovoš auf Lovosice und die Elbelandschaft',
    back: 'Zurück zu Europe Explorer',
    story: 'Die Geschichte von Lovosice reicht weiter zurück, als das heutige industrielle Stadtbild vermuten lässt. Archäologische Funde belegen die Bedeutung des Ortes bereits in vorgeschichtlicher Zeit. Erstmals schriftlich erwähnt wurde Lovosice 1143, als Fürst Vladislav II. das Dorf dem Prämonstratenserkloster Strahov schenkte. Im 16. Jahrhundert entwickelte sich die örtliche Feste zu einem Renaissance-Schloss; 1600 erhob Adam von Waldstein den Ort zur Stadt. Auch in die europäische Geschichte ging Lovosice ein: Am 1. Oktober 1756 begann hier mit einer Schlacht zwischen preußischen und österreichischen Truppen der Siebenjährige Krieg. Die Eisenbahnverbindung zwischen Prag und Dresden förderte ab 1850 die industrielle Entwicklung. An die ältere Eleganz erinnern die 1745 errichtete Barockkirche St. Wenzel und die Pfannschmidt-Villa von 1887. Über der Stadt erhebt sich der Lovoš, während die nahe Porta Bohemica den Weg in das Böhmische Mittelgebirge öffnet.'
  },
  en: {
    locale: 'en_US',
    title: 'Lovosice – an Elbe town beneath Mount Lovoš | Europe Explorer',
    description: 'Discover Lovosice on the Elbe: St Wenceslas Baroque Church, Pfannschmidt Villa, the 1756 battle and the views from Mount Lovoš.',
    kicker: 'Between the Elbe, Mount Lovoš and the gateway to the Bohemian Uplands',
    lead: 'Lovosice stands on the left bank of the Elbe, where the river plain meets the striking volcanic hills of the Bohemian Uplands. Mount Lovoš rises above the town, with Porta Bohemica nearby.',
    support: 'Explore the historic centre, the Elbe waterfront, local landmarks and routes into the Bohemian Uplands on the Europe Explorer map.',
    cta: 'Explore Lovosice on the map',
    storyTitle: 'From an old trading settlement to an Elbe town',
    factLabel: 'Did you know?',
    fact: 'The first major battle of the Seven Years’ War, between Prussian and Austrian forces, took place near Lovosice on 1 October 1756.',
    imageAlt: 'Panoramic view of Lovosice and the Elbe plain from Mount Lovoš',
    back: 'Back to Europe Explorer',
    story: 'Lovosice has a longer history than its modern industrial appearance might suggest. Archaeological finds point to the importance of the settlement in prehistoric times; its first written mention dates to 1143, when Prince Vladislaus II donated the village to Strahov Monastery. During the sixteenth century, a local fortress was transformed into a Renaissance château, and in 1600 Adam of Waldstein granted Lovosice town status. The town also entered European history on 1 October 1756, when a battle between Prussian and Austrian troops marked the opening of the Seven Years’ War. The railway linking Prague and Dresden, opened through the area in 1850–1851, encouraged industrial growth. Earlier periods are recalled by the Baroque Church of St Wenceslas, completed in 1745, and Pfannschmidt Villa, built in 1887. Above the town rises Mount Lovoš, while the nearby Porta Bohemica forms a dramatic gateway into the Bohemian Uplands.'
  },
  es: {
    locale: 'es_ES',
    title: 'Lovosice – la ciudad del Elba al pie del monte Lovoš | Europe Explorer',
    description: 'Descubre Lovosice junto al Elba: la iglesia barroca de San Wenceslao, la villa Pfannschmidt, la batalla de 1756 y el monte Lovoš.',
    kicker: 'Entre el Elba, el monte Lovoš y la puerta de las Tierras Altas de Bohemia',
    lead: 'Lovosice se extiende en la orilla izquierda del Elba, donde la llanura fluvial se encuentra con las colinas volcánicas de las Tierras Altas de Bohemia. El monte Lovoš domina la ciudad y la Porta Bohemica queda muy cerca.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico, la ribera del Elba, los monumentos locales y las rutas hacia las Tierras Altas de Bohemia.',
    cta: 'Explorar Lovosice en el mapa',
    storyTitle: 'De antiguo asentamiento comercial a ciudad del Elba',
    factLabel: '¿Sabías que…?',
    fact: 'La primera gran batalla de la guerra de los Siete Años entre Prusia y Austria tuvo lugar cerca de Lovosice el 1 de octubre de 1756.',
    imageAlt: 'Vista panorámica de Lovosice y la llanura del Elba desde el monte Lovoš',
    back: 'Volver a Europe Explorer',
    story: 'La historia de Lovosice es mucho más antigua de lo que su imagen industrial actual podría sugerir. Los hallazgos arqueológicos indican que el lugar ya tenía importancia en tiempos prehistóricos. Su primera mención escrita data de 1143, cuando el príncipe Vladislao II donó la aldea al monasterio premonstratense de Strahov. En el siglo XVI, la antigua fortaleza se transformó gradualmente en un palacio renacentista y, en 1600, Adam de Valdštejn concedió a Lovosice el rango de ciudad. El lugar también pasó a la historia europea el 1 de octubre de 1756, cuando una batalla entre tropas prusianas y austriacas abrió la guerra de los Siete Años. El ferrocarril entre Praga y Dresde impulsó después el desarrollo industrial. De épocas anteriores quedan la iglesia barroca de San Wenceslao, de 1745, y la villa Pfannschmidt, construida en 1887. Sobre la ciudad se alza el monte Lovoš y, cerca, la Porta Bohemica abre el camino hacia las Tierras Altas de Bohemia.'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Lovosice – la ville de l’Elbe au pied du mont Lovoš | Europe Explorer',
    description: 'Découvrez Lovosice au bord de l’Elbe : église baroque Saint-Venceslas, villa Pfannschmidt, bataille de 1756 et mont Lovoš.',
    kicker: 'Entre l’Elbe, le mont Lovoš et la porte des Hautes Terres de Bohême',
    lead: 'Lovosice s’étend sur la rive gauche de l’Elbe, à la rencontre de la plaine fluviale et des collines volcaniques des Hautes Terres de Bohême. Le mont Lovoš domine la ville et la Porta Bohemica se trouve tout près.',
    support: 'Explorez sur la carte Europe Explorer le centre historique, les berges de l’Elbe, les monuments et les itinéraires vers les Hautes Terres de Bohême.',
    cta: 'Explorer Lovosice sur la carte',
    storyTitle: 'D’un ancien comptoir commercial à une ville de l’Elbe',
    factLabel: 'Le saviez-vous ?',
    fact: 'La première grande bataille de la guerre de Sept Ans entre les armées prussienne et autrichienne eut lieu près de Lovosice le 1er octobre 1756.',
    imageAlt: 'Vue panoramique de Lovosice et de la plaine de l’Elbe depuis le mont Lovoš',
    back: 'Retour à Europe Explorer',
    story: 'L’histoire de Lovosice est bien plus ancienne que ne le laisse penser son visage industriel actuel. Des découvertes archéologiques attestent l’importance du site dès la préhistoire. La première mention écrite date de 1143, lorsque le prince Vladislav II fit don du village au monastère prémontré de Strahov. Au XVIe siècle, la forteresse locale fut progressivement transformée en château Renaissance et, en 1600, Adam de Valdštejn éleva Lovosice au rang de ville. Le lieu entra aussi dans l’histoire européenne le 1er octobre 1756 : une bataille entre troupes prussiennes et autrichiennes marqua le début de la guerre de Sept Ans. Le chemin de fer reliant Prague à Dresde favorisa ensuite l’industrialisation. L’église baroque Saint-Venceslas, achevée en 1745, et la villa Pfannschmidt de 1887 rappellent les époques précédentes. Au-dessus de la ville se dresse le mont Lovoš ; toute proche, la Porta Bohemica ouvre l’accès aux Hautes Terres de Bohême.'
  },
  it: {
    locale: 'it_IT',
    title: 'Lovosice – la città sull’Elba ai piedi del monte Lovoš | Europe Explorer',
    description: 'Scopri Lovosice sulle rive dell’Elba: la chiesa barocca di San Venceslao, Villa Pfannschmidt, la battaglia del 1756 e il monte Lovoš.',
    kicker: 'Tra l’Elba, il monte Lovoš e la porta degli Altipiani boemi',
    lead: 'Lovosice sorge sulla riva sinistra dell’Elba, dove la pianura fluviale incontra le colline vulcaniche degli Altipiani boemi. Il monte Lovoš domina la città e la vicina Porta Bohemica apre un paesaggio suggestivo.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico, le rive dell’Elba, i monumenti cittadini e i percorsi verso gli Altipiani boemi.',
    cta: 'Esplora Lovosice sulla mappa',
    storyTitle: 'Da antico insediamento commerciale a città sull’Elba',
    factLabel: 'Lo sapevi?',
    fact: 'La prima grande battaglia della guerra dei Sette Anni tra Prussia e Austria si svolse vicino a Lovosice il 1º ottobre 1756.',
    imageAlt: 'Veduta panoramica di Lovosice e della pianura dell’Elba dal monte Lovoš',
    back: 'Torna a Europe Explorer',
    story: 'La storia di Lovosice è molto più antica di quanto suggerisca il suo volto industriale moderno. I ritrovamenti archeologici attestano l’importanza del luogo già in epoca preistorica. La prima menzione scritta risale al 1143, quando il principe Vladislao II donò il villaggio al monastero premostratense di Strahov. Nel XVI secolo la fortezza locale fu trasformata gradualmente in un castello rinascimentale e nel 1600 Adam di Valdštejn conferì a Lovosice il titolo di città. Il luogo entrò anche nella storia europea il 1º ottobre 1756, quando una battaglia tra truppe prussiane e austriache segnò l’inizio della guerra dei Sette Anni. La ferrovia tra Praga e Dresda favorì poi lo sviluppo industriale. Restano testimonianze delle epoche precedenti la chiesa barocca di San Venceslao del 1745 e Villa Pfannschmidt del 1887. Sopra la città si innalza il monte Lovoš; la vicina Porta Bohemica introduce agli Altipiani boemi.'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Lovosice – de Elbestad aan de voet van de Lovoš | Europe Explorer',
    description: 'Ontdek Lovosice aan de Elbe: de barokke Sint-Wenceslauskerk, de Pfannschmidt-villa, de veldslag van 1756 en de berg Lovoš.',
    kicker: 'Tussen de Elbe, de Lovoš en de toegang tot het Boheems Middengebergte',
    lead: 'Lovosice ligt op de linkeroever van de Elbe, waar de rivierdelta overgaat in de markante vulkanische heuvels van het Boheems Middengebergte. Boven de stad rijst de Lovoš op; de Porta Bohemica ligt vlakbij.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum, de Elbe-oever, plaatselijke monumenten en routes naar het Boheems Middengebergte.',
    cta: 'Ontdek Lovosice op de kaart',
    storyTitle: 'Van oude handelsnederzetting tot stad aan de Elbe',
    factLabel: 'Wist je dat?',
    fact: 'De eerste grote veldslag van de Zevenjarige Oorlog tussen Pruisen en Oostenrijk vond op 1 oktober 1756 bij Lovosice plaats.',
    imageAlt: 'Panoramisch uitzicht op Lovosice en de Elbevlakte vanaf de berg Lovoš',
    back: 'Terug naar Europe Explorer',
    story: 'De geschiedenis van Lovosice is ouder dan het huidige industriële uiterlijk doet vermoeden. Archeologische vondsten wijzen erop dat de plaats al in de prehistorie belangrijk was. De eerste schriftelijke vermelding dateert uit 1143, toen vorst Vladislav II het dorp aan het premonstratenzerklooster Strahov schonk. In de zestiende eeuw werd de plaatselijke vesting geleidelijk verbouwd tot een renaissancekasteel en in 1600 verhief Adam van Valdštejn Lovosice tot stad. Ook kreeg de plaats een plek in de Europese geschiedenis: op 1 oktober 1756 begon hier met een veldslag tussen Pruisische en Oostenrijkse troepen de Zevenjarige Oorlog. De spoorlijn tussen Praag en Dresden stimuleerde later de industrie. De barokke Sint-Wenceslauskerk uit 1745 en de Pfannschmidt-villa uit 1887 herinneren aan vroegere tijden. Boven de stad ligt de Lovoš; de nabijgelegen Porta Bohemica vormt de toegang tot het Boheems Middengebergte.'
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
  const regionName = region?.localized_names?.[lang] || COUNTRY[lang]
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Lobositz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-lovosice')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="2848"><meta property="og:image:height" content="2136">',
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/north-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2848" height="2136" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
