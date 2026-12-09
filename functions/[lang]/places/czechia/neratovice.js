import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/neratovice'
const NAME = 'Neratovice'
const CENTER = { lat: '50.255', lon: '14.529', zoom: '14' }
const DESTINATION = { lat: 50.25944, lon: 14.51778 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Lobkovice_Castle_02.jpg/1280px-Lobkovice_Castle_02.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lobkovice_Castle_02.jpg',
  author: 'Czeva',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Neratovice – město na Labi s příběhem Lobkovic a Františka Palackého | Europe Explorer',
    description: 'Poznejte Neratovice a Lobkovice: zámek spojený s Františkem Palackým, kostel Nanebevzetí Panny Marie i průmyslovou historii města na Labi.',
    kicker: 'Město na Labi, kde se potkává průmysl s historií',
    lead: 'Neratovice vyrostly v moderní město na Labi, ale jejich příběh sahá až do středověku. V Lobkovicích stojí zámek, kde pobýval František Palacký, i starobylý kostel připomínající dávnější podobu zdejší krajiny.',
    support: 'Na mapě Europe Exploreru objevíte Neratovice, historické Lobkovice, labské okolí i místa, která utvářela zdejší příběh.',
    cta: 'Prozkoumat Neratovice na mapě',
    storyTitle: 'Od středověké vsi k městu průmyslu a Labe',
    story: 'První písemná zmínka o Neratovicích pochází z roku 1227, kdy se v listinách objevuje ves Neradice. Po staletí patřila k panství sousedních Lobkovic, jejichž dějiny dodnes připomíná renesančně-barokní zámek. Původní gotická tvrz byla na přelomu 16. a 17. století přestavěna a po poškození za třicetileté války obnovena roku 1679. V 19. století zde často pobýval František Palacký, jehož tchán Jan Měchura zámek koupil. Samotné Neratovice se proměnily až s železnicí a průmyslem: na konci 19. století vznikaly první továrny, roku 1950 se osamostatnila Spolana a roku 1957 byly Neratovice povýšeny na město. Vedle moderní zástavby tak město zahrnuje i starší Lobkovice s kostelem Nanebevzetí Panny Marie, rodinnou hrobkou Palackých a Riegrových a klidnou krajinou podél Labe.',
    factLabel: 'Věděli jste?',
    fact: 'Zámek v Lobkovicích získal dnešní podobu po obnově v roce 1679. V 19. století zde často pobýval historik František Palacký.',
    imageAlt: 'Zámek Lobkovice, historická dominanta Neratovic spojená s pobyty Františka Palackého',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Neratovice – Elbestadt mit Schloss Lobkovice und der Geschichte von František Palacký | Europe Explorer',
    description: 'Entdecken Sie Neratovice und Lobkovice: das Schloss, in dem František Palacký zu Gast war, die Mariä-Himmelfahrts-Kirche und die Industriegeschichte an der Elbe.',
    kicker: 'Eine Stadt an der Elbe zwischen Industrie und Geschichte',
    lead: 'Neratovice entwickelte sich zu einer modernen Stadt an der Elbe, doch seine Geschichte reicht bis ins Mittelalter zurück. Im Ortsteil Lobkovice stehen ein Schloss mit Verbindung zu František Palacký und eine alte Kirche.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte Neratovice, das historische Lobkovice, die Elblandschaft und Orte, die die Stadt geprägt haben.',
    cta: 'Neratovice auf der Karte entdecken',
    storyTitle: 'Vom mittelalterlichen Dorf zur Industriestadt an der Elbe',
    story: 'Neratovice wurde erstmals 1227 erwähnt, als eine Urkunde das Dorf Neradice nennt. Jahrhundertelang gehörte es zum benachbarten Gut Lobkovice, dessen Geschichte das Schloss bis heute erzählt. Die gotische Feste wurde um 1600 zum Renaissanceschloss umgebaut und nach Schäden im Dreißigjährigen Krieg 1679 erneuert. Im 19. Jahrhundert wohnte hier oft František Palacký; sein Schwiegervater Jan Měchura hatte das Schloss erworben. Der Wandel kam mit Eisenbahn und Industrie. Ende des 19. Jahrhunderts entstanden Fabriken, 1950 wurde Spolana ein eigenständiger Betrieb und 1957 erhielt der Ort Stadtrecht. Neben modernen Wohnvierteln umfasst die Stadt das historische Lobkovice mit der Mariä-Himmelfahrts-Kirche, der Familiengruft von Palacký und Rieger sowie ruhigen Landschaften an der Elbe.',
    factLabel: 'Schon gewusst?',
    fact: 'Das Schloss Lobkovice erhielt seine heutige Gestalt nach dem Wiederaufbau von 1679. Im 19. Jahrhundert hielt sich hier oft der Historiker František Palacký auf.',
    imageAlt: 'Schloss Lobkovice, ein historisches Wahrzeichen von Neratovice mit Verbindung zu František Palacký',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Neratovice – an Elbe town shaped by Lobkovice and František Palacký | Europe Explorer',
    description: 'Explore Neratovice and Lobkovice: the château associated with František Palacký, the Church of the Assumption and the town’s industrial past on the Elbe.',
    kicker: 'An Elbe town where industry meets history',
    lead: 'Neratovice grew into a modern town on the Elbe, but its story reaches back to the Middle Ages. Historic Lobkovice preserves a château linked with František Palacký and an old church amid the river landscape.',
    support: 'Explore Neratovice, historic Lobkovice, the Elbe landscape and places that shaped the town on the Europe Explorer map.',
    cta: 'Explore Neratovice on the map',
    storyTitle: 'From medieval village to industrial town on the Elbe',
    story: 'Neratovice was first recorded in 1227, when a document mentioned the village of Neradice. For centuries it belonged to the neighbouring estate of Lobkovice, whose past is reflected in its château. The Gothic stronghold was rebuilt as a Renaissance residence around 1600 and restored in 1679 after damage during the Thirty Years’ War. František Palacký often stayed there in the nineteenth century; his father-in-law, Jan Měchura, owned the château. Railways and industry later transformed Neratovice. Factories appeared later, Spolana became an independent enterprise in 1950, and the town gained city status in 1957. Alongside new districts, Neratovice includes historic Lobkovice, with the Church of the Assumption, the family tomb of Palacký and Rieger, and quiet landscapes by the Elbe.',
    factLabel: 'Did you know?',
    fact: 'Lobkovice Château took on its present form after its restoration in 1679. The historian František Palacký often stayed there during the nineteenth century.',
    imageAlt: 'Lobkovice Château, a historic landmark of Neratovice associated with František Palacký',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Neratovice – ciudad del Elba, Lobkovice y František Palacký | Europe Explorer',
    description: 'Descubre Neratovice y Lobkovice: el castillo vinculado a František Palacký, la iglesia de la Asunción y el pasado industrial junto al Elba.',
    kicker: 'Una ciudad junto al Elba entre industria e historia',
    lead: 'Neratovice se convirtió en una ciudad moderna a orillas del Elba, aunque sus raíces se remontan a la Edad Media. En Lobkovice se conservan un castillo ligado a František Palacký y una antigua iglesia.',
    support: 'Explora en el mapa de Europe Explorer Neratovice, la histórica Lobkovice, el paisaje del Elba y los lugares que dieron forma a la ciudad.',
    cta: 'Explorar Neratovice en el mapa',
    storyTitle: 'De aldea medieval a ciudad industrial junto al Elba',
    story: 'Neratovice aparece por primera vez en un documento de 1227, que menciona la aldea de Neradice. Durante siglos perteneció al señorío vecino de Lobkovice, cuyo pasado refleja su castillo. La antigua fortaleza gótica se transformó en residencia renacentista hacia 1600 y fue restaurada en 1679 tras los daños de la Guerra de los Treinta Años. František Palacký residió allí a menudo en el siglo XIX; su suegro Jan Měchura había comprado el castillo. El ferrocarril y la industria transformaron Neratovice. A finales del siglo XIX surgieron fábricas, Spolana se independizó en 1950 y la localidad obtuvo el título de ciudad en 1957. Junto a sus barrios modernos, conserva la histórica Lobkovice, con la iglesia de la Asunción, el panteón familiar de Palacký y Rieger y paisajes tranquilos junto al Elba.',
    factLabel: '¿Sabías que…?',
    fact: 'El castillo de Lobkovice adquirió su aspecto actual tras la reconstrucción de 1679. El historiador František Palacký se alojó allí con frecuencia durante el siglo XIX.',
    imageAlt: 'Castillo de Lobkovice, monumento histórico de Neratovice vinculado a František Palacký',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Neratovice – ville de l’Elbe, château de Lobkovice et František Palacký | Europe Explorer',
    description: 'Découvrez Neratovice et Lobkovice : le château lié à František Palacký, l’église de l’Assomption et le passé industriel au bord de l’Elbe.',
    kicker: 'Une ville de l’Elbe entre industrie et histoire',
    lead: 'Neratovice est devenue une ville moderne au bord de l’Elbe, mais son histoire remonte au Moyen Âge. À Lobkovice, un château lié à František Palacký et une ancienne église témoignent de ce passé.',
    support: 'Explorez sur la carte Europe Explorer Neratovice, le quartier historique de Lobkovice, les paysages de l’Elbe et les lieux qui ont façonné la ville.',
    cta: 'Explorer Neratovice sur la carte',
    storyTitle: 'Du village médiéval à la ville industrielle de l’Elbe',
    story: 'Neratovice apparaît pour la première fois dans un document de 1227, qui mentionne le village de Neradice. Pendant des siècles, celui-ci dépendit du domaine voisin de Lobkovice, dont le château rappelle le passé. La forteresse gothique fut transformée en résidence Renaissance vers 1600, puis restaurée en 1679 après la guerre de Trente Ans. František Palacký y séjourna souvent au XIXe siècle ; son beau-père Jan Měchura avait acheté le château. Le chemin de fer et l’industrie transformèrent ensuite Neratovice. Des usines apparurent à la fin du XIXe siècle, Spolana devint indépendante en 1950 et Neratovice obtint le statut de ville en 1957. La commune comprend Lobkovice, son église de l’Assomption, le tombeau familial des Palacký et des Rieger, et les paysages paisibles de l’Elbe.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le château de Lobkovice prit sa forme actuelle après sa restauration en 1679. L’historien František Palacký y séjourna souvent au XIXe siècle.',
    imageAlt: 'Château de Lobkovice, monument historique de Neratovice associé à František Palacký',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Neratovice – città sull’Elba, Lobkovice e František Palacký | Europe Explorer',
    description: 'Scopri Neratovice e Lobkovice: il castello legato a František Palacký, la chiesa dell’Assunzione e il passato industriale lungo l’Elba.',
    kicker: 'Una città sull’Elba tra industria e storia',
    lead: 'Neratovice è diventata una città moderna sull’Elba, ma le sue origini risalgono al Medioevo. A Lobkovice si conservano un castello legato a František Palacký e un’antica chiesa.',
    support: 'Esplora sulla mappa di Europe Explorer Neratovice, la storica Lobkovice, il paesaggio dell’Elba e i luoghi che hanno plasmato la città.',
    cta: 'Esplora Neratovice sulla mappa',
    storyTitle: 'Da villaggio medievale a città industriale sull’Elba',
    story: 'Neratovice compare per la prima volta in un documento del 1227, che cita il villaggio di Neradice. Per secoli appartenne alla vicina tenuta di Lobkovice, la cui storia rivive nel castello. L’antica fortezza gotica fu trasformata in residenza rinascimentale intorno al 1600 e restaurata nel 1679 dopo la guerra dei Trent’anni. Nell’Ottocento vi soggiornò spesso František Palacký; il suocero Jan Měchura possedeva il castello. Ferrovia e industria trasformarono poi Neratovice. Alla fine del XIX secolo sorsero fabbriche, nel 1950 Spolana divenne un’impresa autonoma e nel 1957 Neratovice ottenne il titolo di città. Accanto ai quartieri moderni, il comune comprende la storica Lobkovice, con la chiesa dell’Assunzione, la tomba dei Palacký e dei Rieger e i tranquilli paesaggi lungo l’Elba.',
    factLabel: 'Lo sapevi?',
    fact: 'Il castello di Lobkovice assunse l’aspetto attuale dopo il restauro del 1679. Nel XIX secolo vi soggiornò spesso lo storico František Palacký.',
    imageAlt: 'Castello di Lobkovice, monumento storico di Neratovice legato a František Palacký',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Neratovice – Elbestad met Lobkovice en František Palacký | Europe Explorer',
    description: 'Ontdek Neratovice en Lobkovice: het kasteel dat met František Palacký verbonden is, de Maria-Tenhemelopnemingkerk en het industriële verleden aan de Elbe.',
    kicker: 'Een stad aan de Elbe waar industrie en geschiedenis samenkomen',
    lead: 'Neratovice groeide uit tot een moderne stad aan de Elbe, maar de geschiedenis gaat terug tot de middeleeuwen. In Lobkovice staan een kasteel dat met František Palacký verbonden is en een oude kerk.',
    support: 'Ontdek op de kaart van Europe Explorer Neratovice, het historische Lobkovice, het Elbelandschap en de plekken die de stad hebben gevormd.',
    cta: 'Ontdek Neratovice op de kaart',
    storyTitle: 'Van middeleeuws dorp tot industriestad aan de Elbe',
    story: 'Neratovice werd voor het eerst vermeld in een document uit 1227, waarin het dorp Neradice wordt genoemd. Eeuwenlang hoorde het bij het naburige landgoed Lobkovice, met een kasteel dat aan dit verleden herinnert. De gotische burcht werd rond 1600 verbouwd tot renaissancekasteel en na de Dertigjarige Oorlog in 1679 hersteld. František Palacký verbleef er vaak; zijn schoonvader Jan Měchura kocht het kasteel. Neratovice veranderde later door spoorwegen en industrie. Aan het einde van de negentiende eeuw ontstonden fabrieken, in 1950 werd Spolana zelfstandig en in 1957 kreeg Neratovice stadsrechten. Naast moderne wijken omvat de gemeente het historische Lobkovice, met de Maria-Tenhemelopnemingkerk, het familiegraf van Palacký en Rieger en rustige landschappen langs de Elbe.',
    factLabel: 'Wist je dat?',
    fact: 'Kasteel Lobkovice kreeg zijn huidige vorm na de restauratie van 1679. De historicus František Palacký verbleef er in de negentiende eeuw regelmatig.',
    imageAlt: 'Kasteel Lobkovice, een historisch herkenningspunt van Neratovice dat verbonden is met František Palacký',
    back: 'Terug naar Europe Explorer'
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Neradice', 'Neratowitz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-neratovice')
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
