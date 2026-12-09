import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/lysa-nad-labem'
const NAME = 'Lysá nad Labem'
const CENTER = { lat: '50.201886', lon: '14.839581', zoom: '16' }
const DESTINATION = { lat: 50.201886, lon: 14.839581 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lys%C3%A1_nad_Labem%2C_z%C3%A1mek.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lys%C3%A1_nad_Labem,_z%C3%A1mek.jpg',
  author: 'Honza Groh (Jagro)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-central-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Lysá nad Labem – barokní zámek, sochařský park a příběh Polabí | Europe Explorer",
    "description": "Objevte Lysou nad Labem: Šporkovský zámek, park s 55 alegorickými sochami, kostel sv. Jana Křtitele a rodáka Bedřicha Hrozného.",
    "kicker": "Barokní dědictví Šporků nad labskou nížinou",
    "lead": "Lysá nad Labem spojuje barokní zámek, rozsáhlý sochařský park a kostel sv. Jana Křtitele. Příběh města připomíná šlechtické ambice rodu Šporků i světově proslulého rodáka Bedřicha Hrozného.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat zámecký areál, historické centrum i další místa v Polabí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od královského sídla k baroknímu městu Šporků",
    "story": "Lysá nad Labem vyrůstala nad labskou nížinou pod návrším, na němž stával hrad spojený s počátky českého státu. První písemné zprávy pocházejí z 11. století; městský charakter získala roku 1291, kdy královna Guta podpořila její nové uspořádání. Výraznou podobu jí vtiskl rod Šporků, především František Antonín na přelomu 17. a 18. století. Zámek proměnil v barokní rezidenci a kolem něj vznikl park s mimořádným souborem alegorických plastik, který dnes čítá 55 soch. Nad náměstím Bedřicha Hrozného stojí kostel sv. Jana Křtitele, postavený v letech 1719–1741 podle návrhu Františka Maxmiliána Kaňky. Město připomíná také rodáka Bedřicha Hrozného, který rozluštil chetitský jazyk. Železnice z roku 1874 proměnila Lysou v důležitý dopravní uzel Polabí.",
    "factLabel": "Věděli jste?",
    "fact": "Zámecký park uchovává soubor 55 alegorických soch. Jejich náměty představují mimo jiné měsíce, roční období, den a noc i světadíly.",
    "imageAlt": "Zámek Lysá nad Labem, barokně upravené šlechtické sídlo nad městem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Lysá nad Labem – Barockschloss, Skulpturenpark und Elblandschaft | Europe Explorer",
    "description": "Entdecken Sie Lysá nad Labem mit dem Špork-Schloss, 55 allegorischen Skulpturen, der Johanniskirche und dem Orientalisten Bedřich Hrozný.",
    "kicker": "Barockes Erbe der Špork über der Elbniederung",
    "lead": "Lysá nad Labem verbindet ein Barockschloss, einen weitläufigen Skulpturenpark und die Johanniskirche. Die Stadt erzählt von den Kunstambitionen der Familie Špork und ihrem berühmten Sohn Bedřich Hrozný.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schlossensemble, die historische Stadtmitte und weitere Orte an der Elbe.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom königlichen Sitz zur Barockstadt der Špork",
    "story": "Lysá nad Labem liegt über der Elbniederung an einem Hügel, auf dem einst eine Burg stand. Schriftliche Zeugnisse reichen bis ins 11. Jahrhundert zurück; 1291 erhielt der Ort unter Königin Guta Stadtrechte. Sein barockes Gepräge verdankt er dem Geschlecht Špork, insbesondere Franz Anton von Špork um 1700. Er ließ das Schloss zur Residenz umgestalten und schuf einen Park mit einem Ensemble allegorischer Skulpturen, das 55 Figuren umfasst. Über dem Platz Bedřich-Hrozný erhebt sich die zwischen 1719 und 1741 nach Plänen von František Maxmilián Kaňka errichtete Johanniskirche. Die Stadt erinnert auch an den hier geborenen Orientalisten Bedřich Hrozný, dem die Entzifferung der hethitischen Sprache gelang. Die Eisenbahn von 1874 machte Lysá zu einem wichtigen Verkehrsknoten der Elblandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Schlosspark bewahrt ein Ensemble aus 55 allegorischen Skulpturen. Ihre Themen umfassen unter anderem Monate, Jahreszeiten, Tag und Nacht sowie die Erdteile.",
    "imageAlt": "Schloss Lysá nad Labem, barock gestalteter Adelssitz über der Stadt",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Lysá nad Labem – Baroque château, sculpture park and Elbe heritage | Europe Explorer",
    "description": "Explore Lysá nad Labem, its Špork château, park of 55 allegorical sculptures, Church of St John the Baptist and native son Bedřich Hrozný.",
    "kicker": "Špork Baroque heritage above the Elbe lowlands",
    "lead": "Lysá nad Labem brings together a Baroque château, an extensive sculpture park and the Church of St John the Baptist. Its story reflects the artistic ambition of the Špork family and the achievements of its famous son, Bedřich Hrozný.",
    "support": "Explore the château grounds, historic centre and other places in the Elbe region on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From royal estate to the Baroque town of the Šporks",
    "story": "Lysá nad Labem rises above the Elbe lowlands beneath a hill once crowned by a castle. Written records date back to the eleventh century; in 1291, Queen Guta helped establish its medieval town status. Its Baroque character took shape under the Špork family, especially Count Franz Anton von Špork around 1700. He transformed the château into a grand residence and developed a park with an exceptional collection of allegorical sculptures, now numbering 55 figures. Above Bedřich Hrozný Square stands the Church of St John the Baptist, built between 1719 and 1741 to a design by František Maxmilián Kaňka. The town honours its native son Bedřich Hrozný, the orientalist who deciphered the Hittite language. The railway opened in 1874 and made Lysá an important transport junction in the Elbe region.",
    "factLabel": "Did you know?",
    "fact": "The château park preserves a collection of 55 allegorical sculptures. Their subjects include the months, seasons, day and night, and the continents.",
    "imageAlt": "Lysá nad Labem château, a Baroque noble residence overlooking the town",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Lysá nad Labem – castillo barroco, parque escultórico y legado del Elba | Europe Explorer",
    "description": "Descubre Lysá nad Labem, el castillo de los Špork, sus 55 esculturas alegóricas, la iglesia de San Juan Bautista y Bedřich Hrozný.",
    "kicker": "El legado barroco de los Špork sobre el valle del Elba",
    "lead": "Lysá nad Labem reúne un castillo barroco, un amplio parque escultórico y la iglesia de San Juan Bautista. Su historia refleja la ambición artística de los Špork y la trayectoria de su célebre vecino Bedřich Hrozný.",
    "support": "Explora en el mapa de Europe Explorer el recinto del castillo, el centro histórico y otros lugares del valle del Elba.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De residencia real a ciudad barroca de los Špork",
    "story": "Lysá nad Labem se alza sobre la llanura del Elba, bajo una colina donde hubo un castillo. Las primeras noticias escritas se remontan al siglo XI; en 1291, la reina Guta impulsó la organización local y su reconocimiento como villa. La ciudad adquirió su carácter barroco bajo la familia Špork, sobre todo durante la época del conde Franz Anton von Špork, hacia 1700. Transformó el castillo en residencia y creó un parque con esculturas alegóricas, que hoy reúne 55 figuras. Sobre la plaza Bedřich Hrozný se levanta la iglesia de San Juan Bautista, construida entre 1719 y 1741 según el proyecto de František Maxmilián Kaňka. La ciudad recuerda a Bedřich Hrozný, orientalista local que descifró la lengua hitita. El ferrocarril de 1874 convirtió a Lysá en un importante nudo de transporte del Elba.",
    "factLabel": "¿Sabías que…?",
    "fact": "El parque del castillo conserva 55 esculturas alegóricas. Sus temas representan, entre otros, los meses, las estaciones, el día y la noche y los continentes.",
    "imageAlt": "Castillo de Lysá nad Labem, residencia nobiliaria barroca sobre la ciudad",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Lysá nad Labem – château baroque, parc sculpté et héritage de l’Elbe | Europe Explorer",
    "description": "Découvrez Lysá nad Labem, le château des Špork, ses 55 sculptures allégoriques, l’église Saint-Jean-Baptiste et Bedřich Hrozný.",
    "kicker": "L’héritage baroque des Špork au-dessus de la plaine de l’Elbe",
    "lead": "Lysá nad Labem réunit un château baroque, un vaste parc sculpté et l’église Saint-Jean-Baptiste. Son histoire évoque les ambitions artistiques des Špork et le parcours de son célèbre enfant, Bedřich Hrozný.",
    "support": "Explorez sur la carte Europe Explorer le domaine du château, le centre historique et les autres sites de la région de l’Elbe.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’un domaine royal à la ville baroque des Špork",
    "story": "Lysá nad Labem domine la plaine de l’Elbe depuis une colline où se dressait un château. Les premières mentions écrites remontent au XIe siècle ; en 1291, la reine Guta contribua à l’organisation urbaine. La ville prit son caractère baroque sous la famille Špork, surtout à l’époque du comte Franz Anton von Špork vers 1700. Il transforma le château en résidence et aménagea un parc orné de sculptures allégoriques, qui compte 55 figures. Au-dessus de la place Bedřich Hrozný s’élève l’église Saint-Jean-Baptiste, construite entre 1719 et 1741 d’après les plans de František Maxmilián Kaňka. La ville rend hommage à Bedřich Hrozný, orientaliste né ici, qui déchiffra la langue hittite. Le chemin de fer, arrivé en 1874, fit de Lysá un important nœud de transport dans la région de l’Elbe.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc du château conserve 55 sculptures allégoriques. Leurs thèmes évoquent notamment les mois, les saisons, le jour et la nuit ainsi que les continents.",
    "imageAlt": "Château de Lysá nad Labem, résidence aristocratique baroque dominant la ville",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Lysá nad Labem – castello barocco, parco scultoreo e storia dell’Elba | Europe Explorer",
    "description": "Scopri Lysá nad Labem, il castello degli Špork, il parco con 55 sculture allegoriche, la chiesa di San Giovanni Battista e Bedřich Hrozný.",
    "kicker": "L’eredità barocca degli Špork sopra la pianura dell’Elba",
    "lead": "Lysá nad Labem unisce un castello barocco, un vasto parco scultoreo e la chiesa di San Giovanni Battista. La sua storia racconta le ambizioni artistiche degli Špork e il percorso del celebre concittadino Bedřich Hrozný.",
    "support": "Esplora sulla mappa di Europe Explorer il complesso del castello, il centro storico e altri luoghi nella regione dell’Elba.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da residenza reale a città barocca degli Špork",
    "story": "Lysá nad Labem domina la pianura dell’Elba da una collina dove un tempo sorgeva un castello. Le prime testimonianze scritte risalgono all’XI secolo; nel 1291 la regina Guta favorì l’organizzazione urbana dell’insediamento. Il carattere barocco si formò sotto la famiglia Špork, soprattutto con il conte Franz Anton von Špork intorno al 1700. Il conte trasformò il castello in residenza e realizzò un parco con un complesso di sculture allegoriche, che oggi conta 55 figure. Sopra piazza Bedřich Hrozný si innalza la chiesa di San Giovanni Battista, costruita tra il 1719 e il 1741 su progetto di František Maxmilián Kaňka. La città ricorda Bedřich Hrozný, orientalista nato qui che decifrò la lingua ittita. La ferrovia del 1874 rese Lysá un importante nodo di trasporto nella regione dell’Elba.",
    "factLabel": "Lo sapevi?",
    "fact": "Il parco del castello conserva un insieme di 55 sculture allegoriche. I soggetti rappresentano, tra l’altro, mesi, stagioni, giorno e notte e continenti.",
    "imageAlt": "Castello di Lysá nad Labem, residenza nobiliare barocca sopra la città",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Lysá nad Labem – barokkasteel, beeldenpark en Elbegeschiedenis | Europe Explorer",
    "description": "Ontdek Lysá nad Labem met het Špork-kasteel, 55 allegorische beelden, de Sint-Johannes-de-Doperkerk en plaatsgenoot Bedřich Hrozný.",
    "kicker": "Barok erfgoed van de Špork boven de Elbevlakte",
    "lead": "Lysá nad Labem brengt een barokkasteel, een uitgestrekt beeldenpark en de Sint-Johannes-de-Doperkerk samen. De geschiedenis weerspiegelt de artistieke ambities van de familie Špork en de prestaties van de beroemde plaatsgenoot Bedřich Hrozný.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteelterrein, het historische centrum en andere plekken in het Elbegebied.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van koninklijk domein tot barokstad van de Špork",
    "story": "Lysá nad Labem ligt boven de Elbevlakte, onder een heuvel waar ooit een burcht stond. De eerste schriftelijke vermeldingen dateren uit de elfde eeuw; in 1291 bevorderde koningin Guta de stedelijke ontwikkeling. Het barokke karakter kreeg de stad onder de familie Špork, vooral tijdens de periode van graaf Franz Anton von Špork rond 1700. Hij liet het kasteel tot residentie verbouwen en legde een park aan met een verzameling allegorische beelden, tegenwoordig 55 figuren. Boven het Bedřich Hroznýplein staat de Sint-Johannes-de-Doperkerk, gebouwd tussen 1719 en 1741 naar een ontwerp van František Maxmilián Kaňka. De stad eert Bedřich Hrozný, de hier geboren oriëntalist die de Hettitische taal ontcijferde. De spoorlijn uit 1874 maakte Lysá tot een belangrijk vervoersknooppunt in het Elbegebied.",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteelpark bewaart een verzameling van 55 allegorische beelden. De onderwerpen verbeelden onder meer maanden, seizoenen, dag en nacht en de werelddelen.",
    "imageAlt": "Kasteel van Lysá nad Labem, een barokke adellijke residentie boven de stad",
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
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Neradice', 'Neratowitz'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-lysa-nad-labem')
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="915">',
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="915" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml, '</main>', '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
