import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/cernosice'
const NAME = 'Černošice'
// The map frame targets the historic Church of the Assumption and the villa quarter.
const CENTER = { lat: '49.9635262', lon: '14.3226802', zoom: '15' }
const DESTINATION = { lat: 49.9635262, lon: 14.3226802 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/%C4%8Cerno%C5%A1ice%2C_Zde%C5%88ka_Lhoty%2C_vila_And%C4%9Bla.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C4%8Cerno%C5%A1ice,_Zde%C5%88ka_Lhoty,_vila_And%C4%9Bla.jpg',
  author: 'ŠJů',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Černošice – letní vily, Jan Kotěra a údolí Berounky | Europe Explorer",
    "description": "Objevte Černošice: vilovou architekturu, letní rezidence pražských umělců, kostel Nanebevzetí Panny Marie a údolí Berounky.",
    "kicker": "Město letních vil, architektury a zeleného údolí Berounky",
    "lead": "Na okraji Prahy se podél Berounky zachovala čtvrť letních vil, které si na přelomu 19. a 20. století stavěli pražští podnikatelé a umělci. Černošice spojují staré vesnické kořeny s architekturou Jana Kotěry a krajinou Českého krasu.",
    "support": "Prozkoumejte vilovou čtvrť, kostel Nanebevzetí Panny Marie a okolí Berounky na mapě Europe Exploreru.",
    "cta": "Prozkoumat Černošice na mapě",
    "storyTitle": "Letní rezidence, které proměnily údolí Berounky",
    "story": "Černošice mají starší kořeny, než napovídá jejich dnešní podoba vilového města. První písemná zmínka pochází z roku 1115, kdy ves patřila klášteru v Kladrubech; roku 1292 připadla cisterciákům ze Zbraslavi. Dnešní město spojuje Černošice, Dolní Mokropsy a Vráž. Zásadní obrat přinesla železnice otevřená roku 1862. Snadná cesta z Prahy proměnila údolí Berounky v oblíbené letovisko a podél trati i řeky začaly vyrůstat letní vily pražských podnikatelů a umělců. Některé navrhli Jan Kotěra a František Roith. Vilovou čtvrť v zelených svazích doplňuje kostel Nanebevzetí Panny Marie, připomínaný už roku 1352. Skalní ostrožna nad Berounkou nese jméno Kazín. Romantická legenda ji spojovala s kněžnou Libuší, archeologický výzkum však tuto představu vyvrátil.",
    "factLabel": "Věděli jste?",
    "fact": "Železnice otevřená roku 1862 proměnila Černošice v oblíbené letovisko Pražanů. Některé zdejší vily navrhl architekt Jan Kotěra.",
    "imageAlt": "Vila Anděla z roku 1910 v ulici Zdeňka Lhoty, jedna z černošických letních vil",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Černošice – Sommervillen, Jan Kotěra und das Berounka-Tal | Europe Explorer",
    "description": "Entdecken Sie Černošice mit historischen Sommervillen, der Architektur von Jan Kotěra, der Mariä-Himmelfahrts-Kirche und dem Berounka-Tal.",
    "kicker": "Ein Sommerfrischeort mit Villen und grünen Flusshängen",
    "lead": "Am Rand von Prag bewahrt Černošice eine besondere Villenlandschaft über der Berounka. Um 1900 ließen Prager Unternehmer und Künstler hier Sommerhäuser errichten, darunter Werke bedeutender Architekten wie Jan Kotěra.",
    "support": "Entdecken Sie die Villenviertel, die Mariä-Himmelfahrts-Kirche und die Umgebung der Berounka auf der Europe-Explorer-Karte.",
    "cta": "Černošice auf der Karte entdecken",
    "storyTitle": "Sommerresidenzen, die das Berounka-Tal prägten",
    "story": "Černošice hat ältere Wurzeln, als das Villenbild vermuten lässt. Die erste schriftliche Erwähnung stammt aus dem Jahr 1115; 1292 kam der Ort an die Zisterzienser von Zbraslav. Heute vereint die Stadt Horní Černošice, Dolní Mokropsy und Vráž. Einen Wandel brachte die 1862 eröffnete Eisenbahn. Die Verbindung nach Prag machte das Berounka-Tal zum beliebten Sommerfrischeort. Entlang der Bahn und des Flusses entstanden Villen für Prager Unternehmer und Künstler, darunter Entwürfe von Jan Kotěra und František Roith. Die Villenlandschaft liegt in grünen Hängen über dem Fluss. Die Mariä-Himmelfahrts-Kirche wird bereits 1352 erwähnt. Ein Felsvorsprung über der Berounka trägt den Namen Kazín. Eine Legende verband ihn mit Fürstin Libuše, doch archäologische Forschung widerlegte diese Vorstellung.",
    "factLabel": "Schon gewusst?",
    "fact": "Die 1862 eröffnete Eisenbahn machte Černošice zu einem beliebten Sommerfrischeort der Prager Gesellschaft.",
    "imageAlt": "Villa Anděla aus dem Jahr 1910 in Černošice, ein Beispiel der örtlichen Villenarchitektur",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Černošice – summer villas, Jan Kotěra and the Berounka valley | Europe Explorer",
    "description": "Discover Černošice, its historic summer villas, architecture by Jan Kotěra, the Church of the Assumption and the Berounka valley.",
    "kicker": "A riverside summer retreat shaped by remarkable villas",
    "lead": "On Prague’s southwestern edge, Černošice preserves a distinctive quarter of summer villas above the Berounka. Around 1900, Prague entrepreneurs and artists built elegant retreats here, including houses designed by leading Czech architects such as Jan Kotěra.",
    "support": "Explore the villa quarter, the Church of the Assumption and the Berounka riverside on the Europe Explorer map.",
    "cta": "Explore Černošice on the map",
    "storyTitle": "Summer villas that reshaped the Berounka valley",
    "story": "Černošice has deeper roots than its image as a villa town suggests. Its first written record dates to 1115; in 1292 the settlement passed to the Cistercians of Zbraslav. The town grew from Horní Černošice, Dolní Mokropsy and Vráž. The railway, opened in 1862, brought change. Easy access from Prague turned the Berounka valley into a summer retreat. Along the railway and river, Prague entrepreneurs and artists built elegant holiday villas, some designed by Jan Kotěra and František Roith. Their work created a distinctive quarter among green slopes. The Church of the Assumption of the Virgin Mary is recorded as early as 1352. A rocky headland above the Berounka is known as Kazín. A romantic legend linked it to Princess Libuše, but archaeology later disproved that identification.",
    "factLabel": "Did you know?",
    "fact": "The railway opened in 1862 and helped turn Černošice into a popular summer escape for Prague residents.",
    "imageAlt": "Villa Anděla, built in 1910 in Černošice, representing the town’s distinctive villa architecture",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Černošice – villas de verano, Jan Kotěra y el valle del Berounka | Europe Explorer",
    "description": "Descubre Černošice, sus villas históricas, la arquitectura de Jan Kotěra, la iglesia de la Asunción y el valle del Berounka.",
    "kicker": "Un refugio de verano junto al río y entre villas singulares",
    "lead": "En el extremo suroeste de Praga, Černošice conserva un singular barrio de villas sobre el Berounka. Hacia 1900, empresarios y artistas de Praga construyeron aquí residencias de verano, algunas diseñadas por arquitectos destacados como Jan Kotěra.",
    "support": "Explora el barrio de villas, la iglesia de la Asunción y la ribera del Berounka en el mapa de Europe Explorer.",
    "cta": "Explorar Černošice en el mapa",
    "storyTitle": "Villas de verano que transformaron el valle del Berounka",
    "story": "Černošice tiene raíces más antiguas de lo que su imagen de ciudad de villas sugiere. La primera mención escrita data de 1115; en 1292 pasó a los cistercienses de Zbraslav. La ciudad reúne Horní Černošice, Dolní Mokropsy y Vráž. El ferrocarril, inaugurado en 1862, marcó un cambio. La conexión con Praga convirtió el valle del Berounka en lugar de veraneo. Junto a la vía y al río surgieron villas para empresarios y artistas praguenses, algunas diseñadas por Jan Kotěra y František Roith. Así nació un conjunto singular entre laderas verdes. La iglesia de la Asunción de la Virgen María ya se menciona en 1352. Un promontorio rocoso sobre el Berounka recibe el nombre de Kazín. Una leyenda lo vinculaba con la princesa Libuše, pero la arqueología desmintió esa identificación.",
    "factLabel": "¿Sabías que…?",
    "fact": "La línea ferroviaria, inaugurada en 1862, convirtió Černošice en un apreciado lugar de veraneo para los habitantes de Praga.",
    "imageAlt": "Villa Anděla, construida en 1910 en Černošice, ejemplo de la arquitectura residencial local",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Černošice – villas d’été, Jan Kotěra et vallée de la Berounka | Europe Explorer",
    "description": "Découvrez Černošice, ses villas historiques, l’architecture de Jan Kotěra, l’église de l’Assomption et la vallée de la Berounka.",
    "kicker": "Une villégiature au bord de la Berounka et ses villas",
    "lead": "À la périphérie sud-ouest de Prague, Černošice conserve un quartier remarquable de villas au-dessus de la Berounka. Vers 1900, des entrepreneurs et artistes pragois y firent bâtir leurs résidences d’été, dont certaines furent conçues par Jan Kotěra.",
    "support": "Explorez le quartier des villas, l’église de l’Assomption et les rives de la Berounka sur la carte Europe Explorer.",
    "cta": "Explorer Černošice sur la carte",
    "storyTitle": "Les villas d’été qui ont transformé la vallée de la Berounka",
    "story": "Černošice possède des racines plus anciennes que son image de ville de villas ne le laisse penser. La première mention écrite date de 1115 ; en 1292, le lieu passa aux cisterciens de Zbraslav. La ville réunit Horní Černošice, Dolní Mokropsy et Vráž. Le chemin de fer, ouvert en 1862, marqua un tournant. La liaison avec Prague transforma la vallée de la Berounka en lieu de villégiature. Le long de la voie et de la rivière, des entrepreneurs pragois firent construire des villas, dont certaines furent dessinées par Jan Kotěra et František Roith. Cet ensemble s’inscrit dans les pentes. L’église de l’Assomption de la Vierge Marie est mentionnée dès 1352. Un promontoire rocheux porte le nom de Kazín. Une légende le reliait à la princesse Libuše, mais l’archéologie a réfuté cette identification.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’ouverture du chemin de fer en 1862 fit de Černošice un lieu de villégiature apprécié des habitants de Prague.",
    "imageAlt": "Villa Anděla, construite en 1910 à Černošice, exemple de l’architecture locale des villas",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Černošice – ville estive, Jan Kotěra e la valle della Berounka | Europe Explorer",
    "description": "Scopri Černošice, le ville storiche, l’architettura di Jan Kotěra, la chiesa dell’Assunzione e la valle della Berounka.",
    "kicker": "Un luogo di villeggiatura tra ville e pendii verdi",
    "lead": "Ai margini sud-occidentali di Praga, Černošice conserva un caratteristico quartiere di ville sopra la Berounka. Intorno al 1900 imprenditori e artisti praghesi vi costruirono residenze estive, alcune progettate da importanti architetti come Jan Kotěra.",
    "support": "Esplora il quartiere delle ville, la chiesa dell’Assunzione e le rive della Berounka sulla mappa di Europe Explorer.",
    "cta": "Esplora Černošice sulla mappa",
    "storyTitle": "Le ville estive che cambiarono la valle della Berounka",
    "story": "Černošice ha radici più antiche di quanto suggerisca l’immagine di città di ville. La prima menzione scritta risale al 1115; nel 1292 il villaggio passò ai cistercensi di Zbraslav. La città riunisce Horní Černošice, Dolní Mokropsy e Vráž. La ferrovia, inaugurata nel 1862, segnò una svolta. Il collegamento con Praga trasformò la valle della Berounka in una località estiva. Lungo i binari e il fiume sorsero ville per imprenditori e artisti praghesi, alcune progettate da Jan Kotěra e František Roith. Nacque così un quartiere tra i pendii verdi. La chiesa dell’Assunzione della Vergine Maria è ricordata già nel 1352. Un promontorio roccioso sulla Berounka è chiamato Kazín. Una leggenda lo collegava alla principessa Libuše, ma le ricerche archeologiche hanno smentito questa identificazione.",
    "factLabel": "Lo sapevi?",
    "fact": "La ferrovia, inaugurata nel 1862, rese Černošice una rinomata meta estiva per gli abitanti di Praga.",
    "imageAlt": "Villa Anděla, costruita nel 1910 a Černošice, esempio dell’architettura residenziale locale",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Černošice – zomervilla’s, Jan Kotěra en het Berounkadal | Europe Explorer",
    "description": "Ontdek Černošice met historische zomervilla’s, architectuur van Jan Kotěra, de Maria-Tenhemelopnemingskerk en het Berounkadal.",
    "kicker": "Een zomers toevluchtsoord met villa’s boven de rivier",
    "lead": "Aan de zuidwestelijke rand van Praag bewaart Černošice een bijzondere villawijk boven de Berounka. Rond 1900 lieten ondernemers en kunstenaars uit Praag hier zomerhuizen bouwen, waaronder ontwerpen van bekende architecten zoals Jan Kotěra.",
    "support": "Ontdek de villawijk, de Maria-Tenhemelopnemingskerk en de oevers van de Berounka op de Europe Explorer-kaart.",
    "cta": "Ontdek Černošice op de kaart",
    "storyTitle": "Zomervilla’s die het Berounkadal veranderden",
    "story": "Černošice heeft oudere wortels dan het huidige beeld van een villastad doet vermoeden. De eerste schriftelijke vermelding dateert uit 1115; in 1292 kwam de plaats bij de cisterciënzers van Zbraslav. De stad groeide uit Horní Černošice, Dolní Mokropsy en Vráž. De spoorlijn, geopend in 1862, bracht verandering. De verbinding met Praag maakte het Berounkadal tot een geliefde zomerbestemming. Langs het spoor en de rivier bouwden ondernemers en kunstenaars uit Praag elegante villa’s, waaronder ontwerpen van Jan Kotěra en František Roith. Zo ontstond villalandschap op hellingen. De Maria-Tenhemelopnemingskerk wordt al in 1352 vermeld. Een rots boven de Berounka heet Kazín. Een romantische legende verbond deze plek met prinses Libuše, maar archeologisch onderzoek heeft die voorstelling weerlegd.",
    "factLabel": "Wist je dat?",
    "fact": "De spoorlijn werd in 1862 geopend en maakte Černošice tot een geliefde zomerbestemming voor inwoners van Praag.",
    "imageAlt": "Villa Anděla uit 1910 in Černošice, een voorbeeld van de plaatselijke villa-architectuur",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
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
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'Central Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Cernosice'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-cernosice')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2397" height="2825" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}