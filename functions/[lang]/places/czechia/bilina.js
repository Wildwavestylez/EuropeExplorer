import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/bilina'
const NAME = 'Bílina'
const CENTER = { lat: '50.54854', lon: '13.77536', zoom: '17' }
const DESTINATION = { lat: 50.54854, lon: 13.77536 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/B%C3%ADlina_-_pohled_z_vyhl%C3%ADdky_Na_Chlumu%2C_2025-09%2C_obr01.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:B%C3%ADlina_-_pohled_z_vyhl%C3%ADdky_Na_Chlumu%2C_2025-09%2C_obr01.jpg",
  "author": "Roman Mifek",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Bílina – město s tisíciletou historií, lázněmi a vrchem Bořeň | Europe Explorer",
    "description": "Objevte Bílinu: historické město s první zmínkou z roku 993, zámkem Lobkowiczů, tradicí Bílinské kyselky a vrchem Bořeň.",
    "kicker": "Město, kde se potkává tisíciletá historie s lázeňskou tradicí",
    "lead": "Bílina vyrůstala pod přemyslovským hradištěm a její příběh sahá až do roku 993. Dnes ji charakterizuje zámek, slavná minerální voda a výrazná silueta vrchu Bořeň.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, zámecký areál, lázeňskou čtvrť i krajinu pod Bořní.",
    "cta": "Prozkoumat Bílinu na mapě",
    "storyTitle": "Od přemyslovského hradiště k lázeňskému městu",
    "factLabel": "Věděli jste?",
    "fact": "Bořeň dosahuje výšky 539 metrů a jeho silueta při pohledu od severozápadu připomíná ležícího lva.",
    "imageAlt": "Pohled na Bílinu z vyhlídky Na Chlumu s vrchem Bořeň v pozadí",
    "back": "Zpět na Europe Explorer",
    "story": "Bílina patří k nejstarším historickým centrům severozápadních Čech. Listina papeže Jana XV. z roku 993 už zmiňuje provincii Bilinensis; přemyslovské hradiště střežilo důležitou cestu ze Saska do českého vnitrozemí. Ve 13. století vznikl nový hrad a pod ním opevněné město, jehož středověký půdorys je v centru stále čitelný. Dnešní zámek stojí na místě gotického hradu a jeho podobu utvářeli Lobkovicové. Od 17. století získávala věhlas také Bílinská kyselka, alkalická minerální voda, která se v 19. století vyvážela do světa a zajímala vědce i cestovatele. Nad městem se zvedá Bořeň, znělcový vrch vysoký 539 metrů, jehož silueta připomíná ležícího lva. Bílina tak propojuje tisíciletou historii, šlechtickou architekturu, lázeňskou tradici a krajinu Českého středohoří."
  },
  "de": {
    "locale": "de_DE",
    "title": "Bílina (Bilin) – tausendjährige Geschichte, Heilquellen und Berg Bořeň | Europe Explorer",
    "description": "Entdecken Sie Bílina mit seiner Burg, der berühmten Mineralquelle Bílinská kyselka und dem markanten Berg Bořeň.",
    "kicker": "Eine Stadt zwischen alter Burg und Heilquellentradition",
    "lead": "Bílina entwickelte sich unterhalb einer Přemyslidenburg und ist bereits 993 belegt. Heute prägen das Schloss, das berühmte Mineralwasser und die Silhouette des Berges Bořeň das Stadtbild.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schloss, das Heilbadviertel und die Landschaft am Bořeň.",
    "cta": "Bílina auf der Karte entdecken",
    "storyTitle": "Von der Přemyslidenburg zum Heilbad",
    "factLabel": "Schon gewusst?",
    "fact": "Der Berg Bořeň ist 539 Meter hoch; seine Silhouette erinnert aus nordwestlicher Richtung an einen ruhenden Löwen.",
    "imageAlt": "Blick auf Bílina vom Aussichtspunkt Na Chlumu mit dem Berg Bořeň im Hintergrund",
    "back": "Zurück zu Europe Explorer",
    "story": "Bílina gehört zu den ältesten historischen Orten Nordwestböhmens. Eine Urkunde von Papst Johannes XV. aus dem Jahr 993 erwähnt die Provinz Bilinensis; die Přemyslidenburg bewachte einen Weg aus Sachsen nach Böhmen. Im 13. Jahrhundert entstanden eine neue Burg und eine befestigte Stadt, deren mittelalterlicher Grundriss im Zentrum noch erkennbar ist. Das heutige Schloss steht auf den Fundamenten der gotischen Burg und wurde von der Familie Lobkowitz geprägt. Seit dem 17. Jahrhundert wurde das Mineralwasser Bílinská kyselka bekannt und im 19. Jahrhundert weit exportiert. Über der Stadt erhebt sich der 539 Meter hohe Berg Bořeň, dessen Silhouette an einen ruhenden Löwen erinnert. Bílina verbindet Geschichte, Schlossarchitektur, Heilquellen und die Landschaft des Böhmischen Mittelgebirges."
  },
  "en": {
    "locale": "en_US",
    "title": "Bílina – a thousand years of history, mineral springs and Bořeň | Europe Explorer",
    "description": "Discover Bílina, its historic castle, renowned Bílinská kyselka mineral water and the striking hill of Bořeň.",
    "kicker": "A town shaped by an ancient stronghold and healing springs",
    "lead": "Bílina grew beneath a Přemyslid stronghold and is recorded as early as 993. Today its character is defined by a historic chateau, a celebrated mineral spring and the distinctive outline of Bořeň hill.",
    "support": "Explore the historic centre, chateau grounds, spa quarter and the landscape around Bořeň on the Europe Explorer map.",
    "cta": "Explore Bílina on the map",
    "storyTitle": "From a Přemyslid stronghold to a spa town",
    "factLabel": "Did you know?",
    "fact": "Bořeň rises to 539 metres, and its silhouette resembles a resting lion when seen from the north-west.",
    "imageAlt": "View of Bílina from the Na Chlumu lookout with Bořeň hill in the background",
    "back": "Back to Europe Explorer",
    "story": "Bílina is among the oldest historic centres in north-western Bohemia. A document issued by Pope John XV in 993 mentions the province of Bilinensis; the Přemyslid stronghold guarded a route from Saxony into Bohemia. A new castle and fortified town emerged in the 13th century, and the medieval street plan remains visible in the centre. Today’s chateau stands on the Gothic castle site and owes much to the Lobkowicz family. From the 17th century, Bílinská kyselka mineral water gained fame beyond the region and was widely exported in the 19th century. Above the town rises Bořeň, a 539-metre phonolite hill whose outline resembles a resting lion. Bílina brings together a thousand years of history, aristocratic architecture, spa heritage and the landscape of the Bohemian Central Highlands."
  },
  "es": {
    "locale": "es_ES",
    "title": "Bílina – historia milenaria, aguas minerales y la montaña Bořeň | Europe Explorer",
    "description": "Descubre Bílina, su castillo histórico, el agua mineral Bílinská kyselka y la singular montaña Bořeň.",
    "kicker": "Una ciudad entre una antigua fortaleza y las aguas termales",
    "lead": "Bílina creció bajo una fortaleza de los Přemyslidas y ya aparece documentada en 993. Hoy la definen su palacio histórico, una célebre fuente mineral y la silueta de la montaña Bořeň.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el palacio, el barrio termal y el paisaje de Bořeň.",
    "cta": "Explorar Bílina en el mapa",
    "storyTitle": "De fortaleza de los Přemyslidas a ciudad termal",
    "factLabel": "¿Sabías que…?",
    "fact": "Bořeň alcanza los 539 metros y su silueta recuerda a un león tumbado cuando se contempla desde el noroeste.",
    "imageAlt": "Vista de Bílina desde el mirador Na Chlumu con la montaña Bořeň al fondo",
    "back": "Volver a Europe Explorer",
    "story": "Bílina es uno de los centros históricos más antiguos del noroeste de Bohemia. Un documento del papa Juan XV, fechado en 993, menciona la provincia de Bilinensis; la fortaleza de los Přemyslidas protegía una ruta desde Sajonia hacia Bohemia. En el siglo XIII surgieron un nuevo castillo y una ciudad fortificada, cuyo trazado medieval aún se reconoce en el centro. El palacio actual ocupa el lugar del castillo gótico y debe mucho a la familia Lobkowicz. Desde el siglo XVII, el agua mineral Bílinská kyselka alcanzó fama regional y se exportó ampliamente en el XIX. Sobre la ciudad se alza Bořeň, una montaña de fonolita de 539 metros cuya silueta recuerda a un león tumbado. Bílina reúne historia, arquitectura aristocrática, tradición termal y el paisaje de las Tierras Altas Centrales de Bohemia."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bílina – mille ans d’histoire, eaux minérales et mont Bořeň | Europe Explorer",
    "description": "Découvrez Bílina, son château historique, l’eau minérale Bílinská kyselka et le relief remarquable de Bořeň.",
    "kicker": "Une ville entre forteresse ancienne et tradition thermale",
    "lead": "Bílina s’est développée au pied d’une forteresse des Přemyslides et apparaît dans les sources dès 993. Son château, sa célèbre source minérale et la silhouette de Bořeň marquent aujourd’hui son identité.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château, le quartier thermal et les paysages autour de Bořeň.",
    "cta": "Explorer Bílina sur la carte",
    "storyTitle": "De la forteresse des Přemyslides à la ville thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bořeň culmine à 539 mètres et sa silhouette évoque un lion couché vue depuis le nord-ouest.",
    "imageAlt": "Vue de Bílina depuis le belvédère Na Chlumu avec le mont Bořeň en arrière-plan",
    "back": "Retour à Europe Explorer",
    "story": "Bílina compte parmi les plus anciens centres historiques du nord-ouest de la Bohême. Un acte du pape Jean XV daté de 993 mentionne la province de Bilinensis ; le château des Přemyslides surveillait une route de Saxe vers la Bohême. Au XIIIe siècle, un nouveau château et une ville fortifiée se développèrent, dont le plan médiéval reste lisible. Le château actuel occupe l’emplacement de la forteresse gothique et doit beaucoup à la famille Lobkowicz. Dès le XVIIe siècle, l’eau minérale Bílinská kyselka acquit une renommée et fut exportée au XIXe siècle. Au-dessus de la ville se dresse Bořeň, un relief phonolitique de 539 mètres dont la silhouette évoque un lion couché. Bílina réunit histoire, architecture aristocratique, tradition thermale et paysages des Hautes Terres centrales de Bohême."
  },
  "it": {
    "locale": "it_IT",
    "title": "Bílina – mille anni di storia, sorgenti minerali e il monte Bořeň | Europe Explorer",
    "description": "Scopri Bílina, il suo castello storico, l’acqua minerale Bílinská kyselka e il profilo inconfondibile del monte Bořeň.",
    "kicker": "Una città tra antiche fortezze e sorgenti termali",
    "lead": "Bílina si sviluppò ai piedi di una fortezza dei Přemyslidi ed è documentata già nel 993. Oggi la caratterizzano il castello, la celebre sorgente minerale e il profilo del monte Bořeň.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il castello, il quartiere termale e il paesaggio intorno a Bořeň.",
    "cta": "Esplora Bílina sulla mappa",
    "storyTitle": "Dalla fortezza dei Přemyslidi alla città termale",
    "factLabel": "Lo sapevi?",
    "fact": "Bořeň raggiunge i 539 metri e, visto da nord-ovest, il suo profilo ricorda un leone sdraiato.",
    "imageAlt": "Veduta di Bílina dal belvedere Na Chlumu con il monte Bořeň sullo sfondo",
    "back": "Torna a Europe Explorer",
    "story": "Bílina è uno dei centri storici più antichi della Boemia nord-occidentale. Un documento di papa Giovanni XV del 993 cita già la provincia di Bilinensis; la fortezza dei Přemyslidi sorvegliava una via dalla Sassonia verso la Boemia. Nel XIII secolo sorsero un nuovo castello e una città fortificata, il cui impianto medievale è leggibile nel centro. L’attuale castello occupa il sito della fortezza gotica e deve molto alla famiglia Lobkowicz. Dal XVII secolo l’acqua minerale Bílinská kyselka conquistò fama oltre la regione e nel XIX secolo veniva esportata. Sopra la città si innalza Bořeň, una collina di fonolite alta 539 metri, la cui sagoma ricorda un leone sdraiato. Bílina unisce storia, architettura aristocratica, tradizione termale e il paesaggio degli Altipiani centrali boemi."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bílina – duizend jaar geschiedenis, mineraalwater en de berg Bořeň | Europe Explorer",
    "description": "Ontdek Bílina met het historische kasteel, het mineraalwater Bílinská kyselka en de markante heuvel Bořeň.",
    "kicker": "Een stad van oude burchten en mineraalbronnen",
    "lead": "Bílina groeide onder een Přemyslidenburcht en wordt al in 993 vermeld. Tegenwoordig bepalen het historische kasteel, het beroemde mineraalwater en de opvallende vorm van Bořeň het karakter van de stad.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het kasteel, het kuurgebied en het landschap rond Bořeň.",
    "cta": "Ontdek Bílina op de kaart",
    "storyTitle": "Van Přemyslidenburcht tot kuurstad",
    "factLabel": "Wist je dat?",
    "fact": "Bořeň is 539 meter hoog en het silhouet lijkt vanaf het noordwesten op een liggende leeuw.",
    "imageAlt": "Uitzicht op Bílina vanaf het uitzichtpunt Na Chlumu met de berg Bořeň op de achtergrond",
    "back": "Terug naar Europe Explorer",
    "story": "Bílina behoort tot de oudste historische plaatsen in het noordwesten van Bohemen. Een oorkonde van paus Johannes XV uit 993 noemt provincie Bilinensis; de Přemyslidenburcht bewaakte een route vanuit Saksen. In de dertiende eeuw ontstonden een nieuw kasteel en een ommuurde stad, waarvan het middeleeuwse stratenplan herkenbaar is. Het huidige kasteel staat op de plek van de gotische burcht en werd vooral door de familie Lobkowicz gevormd. Vanaf de zeventiende eeuw kreeg Bílinská kyselka bekendheid buiten de streek; in de negentiende eeuw werd het mineraalwater uitgevoerd. Boven de stad rijst Bořeň op, een fonolietheuvel van 539 meter met een silhouet als een liggende leeuw. Bílina verbindt geschiedenis, adellijke architectuur, kuurtraditie en het landschap van het Boheems Middengebergte."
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Bilin'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-bilina')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="4311"><meta property="og:image:height" content="2875">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4311" height="2875" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
