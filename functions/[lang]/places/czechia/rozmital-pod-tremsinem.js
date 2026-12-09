import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/rozmital-pod-tremsinem'
const NAME = 'Rožmitál pod Třemšínem'
// Editorial facts checked against the municipal information centre and Brdy-Podbrdsko tourism portal.
const CENTER = { lat: '49.6018', lon: '13.8648', zoom: '16' }
const DESTINATION = { lat: 49.6018, lon: 13.8648 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zamek_rozmital_2023.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Zamek_rozmital_2023.jpg',
  author: 'Lucie Voříšková',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Rožmitál pod Třemšínem – zámek, Johanka z Rožmitálu a odkaz Jakuba Jana Ryby | Europe Explorer',
    description: 'Poznejte Rožmitál pod Třemšínem: renesanční zámek Lvů z Rožmitála, Podbrdské muzeum, kostel spojený s Jakubem Janem Rybou a brdskou krajinu.',
    kicker: 'Město pod Brdy, kde se potkává šlechtická historie s hudebním odkazem',
    lead: 'Podbrdské město vyrůstalo ve stínu hradu pánů z Rožmitála. Jeho příběh spojuje renesanční zámek, královnu Johanku, Jakuba Jana Rybu i krajinu lesů a rybníků.',
    support: 'Prozkoumejte zámek, historické centrum, místa spojená s Jakubem Janem Rybou i brdské okolí na mapě Europe Exploreru.',
    cta: 'Prozkoumat Rožmitál na mapě', storyTitle: 'Od hradu Rosenthal k české vánoční mši',
    story: 'Rožmitál pod Třemšínem vyrostl v kotlině pod Brdy, v krajině, kde se lesy střídají s rybníky a údolími potoků. Jeho počátky jsou spojeny s hradem, který nechal po polovině 13. století vybudovat Oldřich z rodu Buziců. Z původního sídla se postupně stal renesanční zámek a centrum panství Lvů z Rožmitála. Právě zdejší rod dal českým dějinám Johanku z Rožmitálu, manželku krále Jiřího z Poděbrad a českou královnu. Jinou, hudební kapitolu města napsal Jakub Jan Ryba. Jako učitel a varhaník působil ve Starém Rožmitále a v kostele Povýšení svatého Kříže pravděpodobně roku 1796 poprvé zazněla jeho Česká mše vánoční „Hej, mistře“. Historii šlechtického rodu, místních řemesel i Rybova života dnes přibližuje Podbrdské muzeum. Rožmitál tak spojuje příběh české královny, hudební tradici a každodenní život podbrdského kraje.',
    factLabel: 'Věděli jste?', fact: 'Jakub Jan Ryba působil ve Starém Rožmitále v letech 1788–1815. V tamním kostele se pravděpodobně roku 1796 poprvé hrála jeho Česká mše vánoční.',
    imageAlt: 'Renesanční zámek Rožmitál pod Třemšínem, historické sídlo rodu Lvů z Rožmitála', back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE', title: 'Rožmitál pod Třemšínem – Schloss, Königin Johanna und das musikalische Erbe Jakub Jan Rybas | Europe Explorer',
    description: 'Entdecken Sie Rožmitál pod Třemšínem mit dem Renaissance-Schloss der Herren von Rožmitál, dem Podbrdské-Museum und den Orten des Komponisten Jakub Jan Ryba.',
    kicker: 'Eine Stadt am Brdy-Gebirge zwischen Adelsgeschichte und Musik',
    lead: 'Am Fuß des Brdy-Gebirges entwickelte sich eine Stadt im Schatten der Herren von Rožmitál. Schloss, Königin Johanna und der Komponist Jakub Jan Ryba prägen ihre Geschichte.',
    support: 'Entdecken Sie das Schloss, die Altstadt, Rybas Wirkungsstätten und die Landschaft des Brdy-Gebirges auf der Europe-Explorer-Karte.',
    cta: 'Rožmitál auf der Karte entdecken', storyTitle: 'Von der Burg Rosenthal zur böhmischen Weihnachtsmesse',
    story: 'Rožmitál pod Třemšínem liegt in einem Becken am Fuß des Brdy-Gebirges, zwischen Wäldern, Teichen und kleinen Bachtälern. Seine Geschichte ist eng mit einer Burg verbunden, die Oldřich aus dem Geschlecht der Buzic nach der Mitte des 13. Jahrhunderts errichten ließ. Aus der mittelalterlichen Anlage entwickelte sich ein Renaissance-Schloss, das zum Zentrum der Herrschaft der Herren von Rožmitál wurde. Aus dieser Familie stammte Johanna von Rožmitál, die Gemahlin König Georgs von Podiebrad und Königin von Böhmen. Eine andere, musikalische Spur hinterließ Jakub Jan Ryba. Als Lehrer und Organist wirkte er im nahen Starý Rožmitál; in der dortigen Kirche soll 1796 erstmals seine berühmte Böhmische Weihnachtsmesse „Hej, mistře“ erklungen sein. Das Podbrdské-Museum erzählt heute von der Adelsfamilie, dem Leben in der Region, traditionellen Handwerken und Rybas Werk. So verbindet die Stadt königliche Geschichte mit Musik und dem Alltag einer Landschaft am Rand des Brdy-Gebirges.',
    factLabel: 'Schon gewusst?', fact: 'Jakub Jan Ryba wirkte von 1788 bis 1815 in Starý Rožmitál. In der dortigen Kirche wurde seine Böhmische Weihnachtsmesse vermutlich 1796 erstmals aufgeführt.',
    imageAlt: 'Renaissanceschloss Rožmitál pod Třemšínem, historischer Sitz der Herren von Rožmitál', back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US', title: 'Rožmitál pod Třemšínem – a Renaissance castle, a Bohemian queen and Jakub Jan Ryba | Europe Explorer',
    description: 'Explore Rožmitál pod Třemšínem: the Renaissance castle of the Lords of Rožmitál, Podbrdské Museum and the churches linked with composer Jakub Jan Ryba.',
    kicker: 'A Brdy foothill town shaped by noble history and music',
    lead: 'Rožmitál grew beneath the castle of the Lords of Rožmitál. Its story brings together a Renaissance residence, a Bohemian queen, composer Jakub Jan Ryba and the wooded Brdy landscape.',
    support: 'Explore the castle, historic centre, places associated with Jakub Jan Ryba and the surrounding Brdy countryside on the Europe Explorer map.',
    cta: 'Explore Rožmitál on the map', storyTitle: 'From Rosenthal Castle to a Czech Christmas Mass',
    story: 'Rožmitál pod Třemšínem lies in a basin beneath the Brdy hills, among forests, fishponds and small stream valleys. Its origins are tied to a castle built after the middle of the thirteenth century by Oldřich of the Buzic family. The medieval stronghold gradually became a Renaissance residence and the centre of the estate held by the Lords of Rožmitál. The family gave Bohemian history Johanna of Rožmitál, wife of King George of Poděbrady and Queen of Bohemia. The town’s best-known musical chapter belongs to Jakub Jan Ryba. He worked as a teacher and organist in nearby Starý Rožmitál, where his celebrated Czech Christmas Mass, „Hej, mistře“, was probably first performed in 1796 in the Church of the Exaltation of the Holy Cross. Today, the Podbrdské Museum introduces visitors to the noble family, regional crafts, local life and Ryba’s work. Rožmitál is therefore more than a gateway to the Brdy landscape: it is a place where royal history, music and the memory of everyday rural life meet.',
    factLabel: 'Did you know?', fact: 'Jakub Jan Ryba worked in Starý Rožmitál from 1788 to 1815. His Czech Christmas Mass was probably first performed in the local church in 1796.',
    imageAlt: 'Renaissance castle of Rožmitál pod Třemšínem, historic seat of the Lords of Rožmitál', back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES', title: 'Rožmitál pod Třemšínem – castillo renacentista, una reina de Bohemia y Jakub Jan Ryba | Europe Explorer',
    description: 'Descubre Rožmitál pod Třemšínem, su castillo renacentista, el Museo Podbrdské y los lugares vinculados al compositor Jakub Jan Ryba.',
    kicker: 'Una ciudad al pie de los Brdy entre historia nobiliaria y música',
    lead: 'Rožmitál creció bajo el castillo de los señores de Rožmitál. Su historia reúne una residencia renacentista, una reina de Bohemia, al compositor Jakub Jan Ryba y los bosques de los Brdy.',
    support: 'Explora el castillo, el centro histórico, los lugares de Jakub Jan Ryba y el paisaje de los Brdy en el mapa de Europe Explorer.',
    cta: 'Explorar Rožmitál en el mapa', storyTitle: 'Del castillo de Rosenthal a la misa de Navidad checa',
    story: 'Rožmitál pod Třemšínem se encuentra en una cuenca al pie de las colinas de Brdy, entre bosques, estanques y pequeños valles. Sus orígenes están ligados a un castillo que Oldřich, de la familia Buzic, mandó construir después de mediados del siglo XIII. La fortaleza medieval se transformó gradualmente en una residencia renacentista y en el centro del señorío de los señores de Rožmitál. De esta familia procedía Johanka de Rožmitál, esposa del rey Jorge de Poděbrady y reina de Bohemia. Otro capítulo fundamental de la ciudad está ligado a la música y a Jakub Jan Ryba. Como maestro y organista trabajó en el cercano Starý Rožmitál; según la tradición histórica, en 1796 se interpretó allí por primera vez su célebre Misa de Navidad checa, «Hej, mistře», en la iglesia de la Exaltación de la Santa Cruz. El Museo Podbrdské presenta hoy la historia de la familia noble, los oficios tradicionales, la vida de la región y la obra de Ryba. Rožmitál une así memoria real, patrimonio musical y paisaje rural.',
    factLabel: '¿Sabías que…?', fact: 'Jakub Jan Ryba trabajó en Starý Rožmitál entre 1788 y 1815. Su Misa de Navidad checa probablemente se interpretó allí por primera vez en 1796.',
    imageAlt: 'Castillo renacentista de Rožmitál pod Třemšínem, antigua residencia de los señores de Rožmitál', back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR', title: 'Rožmitál pod Třemšínem – château Renaissance, reine de Bohême et Jakub Jan Ryba | Europe Explorer',
    description: 'Découvrez Rožmitál pod Třemšínem, son château Renaissance, le musée Podbrdské et les lieux liés au compositeur Jakub Jan Ryba.',
    kicker: 'Une ville au pied des monts Brdy entre histoire seigneuriale et musique',
    lead: 'Rožmitál s’est développé à l’ombre du château des seigneurs de Rožmitál. Son histoire associe une résidence Renaissance, une reine de Bohême, le compositeur Jakub Jan Ryba et les forêts des Brdy.',
    support: 'Explorez le château, le centre historique, les lieux de Jakub Jan Ryba et les paysages des Brdy sur la carte Europe Explorer.',
    cta: 'Explorer Rožmitál sur la carte', storyTitle: 'Du château de Rosenthal à la messe de Noël tchèque',
    story: 'Rožmitál pod Třemšínem se trouve dans une cuvette au pied des monts Brdy, entre forêts, étangs et petites vallées. Ses origines sont liées à un château que fit construire Oldřich, de la famille des Buzic, après le milieu du XIIIe siècle. La forteresse médiévale devint progressivement une résidence Renaissance et le centre du domaine des seigneurs de Rožmitál. Cette famille donna à l’histoire de Bohême Johanka de Rožmitál, épouse du roi Georges de Poděbrady et reine de Bohême. Une autre page essentielle de l’histoire locale est musicale : Jakub Jan Ryba enseigna et joua de l’orgue dans le village voisin de Starý Rožmitál. C’est dans l’église de l’Exaltation de la Sainte-Croix que sa célèbre Messe de Noël tchèque, « Hej, mistře », aurait été jouée pour la première fois en 1796. Le musée Podbrdské présente aujourd’hui l’histoire de la famille noble, les métiers traditionnels, la vie régionale et l’œuvre de Ryba. Rožmitál réunit ainsi mémoire royale, patrimoine musical et paysage rural.',
    factLabel: 'Le saviez-vous ?', fact: 'Jakub Jan Ryba a travaillé à Starý Rožmitál de 1788 à 1815. Sa Messe de Noël tchèque y aurait été interprétée pour la première fois en 1796.',
    imageAlt: 'Château Renaissance de Rožmitál pod Třemšínem, ancienne résidence des seigneurs de Rožmitál', back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT', title: 'Rožmitál pod Třemšínem – castello rinascimentale, una regina di Boemia e Jakub Jan Ryba | Europe Explorer',
    description: 'Scopri Rožmitál pod Třemšínem, il suo castello rinascimentale, il Museo Podbrdské e i luoghi legati al compositore Jakub Jan Ryba.',
    kicker: 'Una città ai piedi dei Brdy tra storia nobiliare e musica',
    lead: 'Rožmitál è cresciuta all’ombra del castello dei signori di Rožmitál. La sua storia intreccia una residenza rinascimentale, una regina di Boemia, il compositore Jakub Jan Ryba e i boschi dei Brdy.',
    support: 'Esplora il castello, il centro storico, i luoghi di Jakub Jan Ryba e il paesaggio dei Brdy sulla mappa di Europe Explorer.',
    cta: 'Esplora Rožmitál sulla mappa', storyTitle: 'Dal castello di Rosenthal alla messa natalizia ceca',
    story: 'Rožmitál pod Třemšínem sorge in una conca ai piedi dei monti Brdy, tra boschi, stagni e piccole valli. Le sue origini sono legate a un castello fatto costruire dopo la metà del XIII secolo da Oldřich, della famiglia dei Buzic. La fortezza medievale divenne gradualmente una residenza rinascimentale e il centro dei possedimenti dei signori di Rožmitál. Da questa famiglia proveniva Johanka di Rožmitál, moglie del re Giorgio di Poděbrady e regina di Boemia. Un altro capitolo importante è quello musicale: Jakub Jan Ryba lavorò come insegnante e organista nella vicina Starý Rožmitál. Nella chiesa dell’Esaltazione della Santa Croce fu probabilmente eseguita per la prima volta nel 1796 la sua celebre Messa natalizia ceca, «Hej, mistře». Oggi il Museo Podbrdské racconta la famiglia nobile, i mestieri tradizionali, la vita della regione e l’opera di Ryba. Rožmitál unisce così memoria regale, tradizione musicale e paesaggio rurale.',
    factLabel: 'Lo sapevi?', fact: 'Jakub Jan Ryba lavorò a Starý Rožmitál dal 1788 al 1815. La sua Messa natalizia ceca vi fu probabilmente eseguita per la prima volta nel 1796.',
    imageAlt: 'Castello rinascimentale di Rožmitál pod Třemšínem, antica sede dei signori di Rožmitál', back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL', title: 'Rožmitál pod Třemšínem – renaissancekasteel, een Boheemse koningin en Jakub Jan Ryba | Europe Explorer',
    description: 'Ontdek Rožmitál pod Třemšínem met het renaissancekasteel, het Podbrdské Museum en de plekken die verbonden zijn met componist Jakub Jan Ryba.',
    kicker: 'Een stad aan de voet van het Brdygebergte, tussen adellijke geschiedenis en muziek',
    lead: 'Rožmitál groeide in de schaduw van het kasteel van de heren van Rožmitál. De geschiedenis verbindt een renaissanceverblijf, een Boheemse koningin, componist Jakub Jan Ryba en de bossen van Brdy.',
    support: 'Ontdek het kasteel, het historische centrum, plaatsen van Jakub Jan Ryba en het landschap van Brdy op de Europe Explorer-kaart.',
    cta: 'Ontdek Rožmitál op de kaart', storyTitle: 'Van kasteel Rosenthal tot de Tsjechische kerstmis',
    story: 'Rožmitál pod Třemšínem ligt in een bekken aan de voet van het Brdygebergte, tussen bossen, vijvers en kleine beekdalen. De oorsprong is verbonden met een kasteel dat Oldřich uit de familie Buzic na het midden van de dertiende eeuw liet bouwen. De middeleeuwse burcht ontwikkelde zich geleidelijk tot een renaissancekasteel en het centrum van het landgoed van de heren van Rožmitál. Uit deze familie kwam Johanna van Rožmitál, echtgenote van koning George van Poděbrady en koningin van Bohemen. Een ander belangrijk hoofdstuk is muzikaal: Jakub Jan Ryba werkte als leraar en organist in het nabijgelegen Starý Rožmitál. In de kerk van de Verheffing van het Heilig Kruis klonk waarschijnlijk in 1796 voor het eerst zijn beroemde Tsjechische Kerstmis, „Hej, mistře“. Het Podbrdské Museum vertelt tegenwoordig over de adellijke familie, traditionele ambachten, het regionale leven en Ryba’s werk. Zo komen koninklijke herinnering, muziek en het landelijke landschap samen.',
    factLabel: 'Wist je dat?', fact: 'Jakub Jan Ryba werkte van 1788 tot 1815 in Starý Rožmitál. Zijn Tsjechische Kerstmis werd daar vermoedelijk in 1796 voor het eerst uitgevoerd.',
    imageAlt: 'Renaissanceslot Rožmitál pod Třemšínem, historische zetel van de heren van Rožmitál', back: 'Terug naar Europe Explorer'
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Rosenthal', 'Rožmitál'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-rozmital-pod-tremsinem')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="853">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
