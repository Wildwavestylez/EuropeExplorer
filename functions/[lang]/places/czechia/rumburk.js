import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/rumburk'
const CENTER = { lat: '50.9515918', lon: '14.5593316', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Rumburk_n%C3%A1m%C4%9Bst%C3%AD_a_sloup_1.jpg/960px-Rumburk_n%C3%A1m%C4%9Bst%C3%AD_a_sloup_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rumburk_n%C3%A1m%C4%9Bst%C3%AD_a_sloup_1.jpg',
  author: 'VitVit',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const COUNTRY = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Rumburk – barokní Loreta, tkalcovská tradice a Šluknovsko | Europe Explorer",
    "description": "Objevte Rumburk ve Šluknovském výběžku: barokní Loretu, kapucínský klášter, podstávkové domy i rozhlednu na Dymníku.",
    "kicker": "Pohraniční město s mimořádným barokním dědictvím",
    "lead": "Rumburk leží v severním cípu Čech, kde se po staletí potkával obchod se Saskem, textilní řemesla a poutní tradice. Jeho největším pokladem je barokní Loreta.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum Rumburku, Loretu i krajinu Šluknovského výběžku.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Rumburk – město obchodu, tkalců a barokní Lorety",
    "factLabel": "Věděli jste?",
    "fact": "Rumburská Loreta vznikala v letech 1704–1709 a patří k nejvýznamnějším barokním loretánským stavbám v Česku.",
    "imageAlt": "Lužické náměstí v Rumburku s mariánským sloupem a historickými domy",
    "back": "Zpět na Česko",
    "story": "Rumburk je doložen už roku 1298 jako tržní osada na severním okraji Čech; městská práva získal roku 1377. Poloha ve Šluknovském výběžku podporovala obchod se Saskem i tkalcovství. Cech pláteníků tu vznikl už roku 1515 a textilní výroba pak po staletí formovala místní život. Nejvýraznější památkou je barokní areál kapucínského kláštera s kostelem sv. Vavřince a loretánskou kaplí, budovanou v letech 1704–1709. Její štuková a sochařská výzdoba vychází z italského vzoru; na návrzích areálu se podílel vídeňský architekt Johann Lucas von Hildebrandt. Na Lužickém náměstí stojí morový sloup z roku 1681, později doplněný sochami světců. Řemeslnou minulost připomínají podstávkové domy ve Šmilovského ulici. Nad městem se zvedá Dymník s cihlovou rozhlednou otevřenou roku 1896."
  },
  "de": {
    "locale": "de_DE",
    "title": "Rumburk – Barocke Loreto-Kapelle und Webertradition | Europe Explorer",
    "description": "Entdecken Sie Rumburk im Schluckenauer Zipfel mit der barocken Loreto-Kapelle, dem Kapuzinerkloster, Umgebindehäusern und dem Aussichtsturm Dymník.",
    "kicker": "Eine Grenzstadt mit außergewöhnlichem Barockerbe",
    "lead": "Rumburk liegt im nördlichsten Zipfel Böhmens. Hier trafen über Jahrhunderte Handel mit Sachsen, Textilhandwerk und Wallfahrtstradition aufeinander.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Rumburk, die Loreto-Kapelle und die Landschaft des Schluckenauer Zipfels.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Rumburk – Handel, Weberei und barocke Wallfahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Loreto-Kapelle von Rumburk entstand zwischen 1704 und 1709 und zählt zu den bedeutendsten Barock-Loreto-Kapellen Tschechiens.",
    "imageAlt": "Der Lužické náměstí in Rumburk mit Mariensäule und historischen Bürgerhäusern",
    "back": "Zurück zu Tschechien",
    "story": "Rumburk ist seit 1298 als Marktort am Nordrand Böhmens belegt; 1377 erhielt es Stadtrecht. Die Lage im Schluckenauer Zipfel förderte den Handel mit Sachsen und die Weberei. Die Leinenweberzunft entstand bereits 1515 und prägte das örtliche Leben über Jahrhunderte. Das bedeutendste Denkmal ist die barocke Kapuzineranlage mit der Laurentiuskirche und der Loreto-Kapelle, die 1704–1709 errichtet wurde. Ihr Stuck- und Skulpturenschmuck folgt einem italienischen Vorbild; an den Entwürfen wirkte der Wiener Architekt Johann Lucas von Hildebrandt mit. Auf dem Lužické náměstí erinnert eine Pestsäule von 1681, später mit Heiligenfiguren ergänzt, an die Barockzeit. Die handwerkliche Vergangenheit zeigen die Umgebindehäuser in der Šmilovského-Straße."
  },
  "en": {
    "locale": "en_US",
    "title": "Rumburk – Baroque Loreto Chapel and the Weaving Heritage of Šluknov | Europe Explorer",
    "description": "Explore Rumburk in the Šluknov Hook, home to a remarkable Baroque Loreto Chapel, a former Capuchin monastery, traditional timber houses and Dymník lookout tower.",
    "kicker": "A borderland town with a remarkable Baroque legacy",
    "lead": "In the northernmost corner of Bohemia, Rumburk grew through trade with Saxony, textile crafts and pilgrimage. Its outstanding landmark is the Baroque Loreto Chapel.",
    "support": "Explore Rumburk’s historic centre, the Loreto complex and the wider Šluknov Hook on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Rumburk – trade, weaving and a Baroque place of pilgrimage",
    "factLabel": "Did you know?",
    "fact": "Rumburk’s Loreto Chapel was built between 1704 and 1709 and is one of the most notable Baroque Loreto buildings in Czechia.",
    "imageAlt": "Lužické Square in Rumburk with its Marian column and historic buildings",
    "back": "Back to Czechia",
    "story": "Rumburk is recorded as a market settlement in 1298 on the northern edge of Bohemia; it received town status in 1377. Its position in the Šluknov Hook encouraged trade with Saxony and weaving. The local linen-weavers’ guild was founded in 1515, and textiles shaped the town for centuries. Its most remarkable landmark is the Baroque Capuchin complex, with the Church of St Lawrence and a Loreto Chapel built between 1704 and 1709. The chapel’s stucco and sculptural decoration follows an Italian model; the Viennese architect Johann Lucas von Hildebrandt contributed to the complex’s design. On Lužické Square, a plague column from 1681, later adorned with statues of saints, recalls the Baroque era. Traditional timber-framed houses in Šmilovského Street preserve the town’s craft heritage."
  },
  "es": {
    "locale": "es_ES",
    "title": "Rumburk – Loreto barroco y tradición textil en Šluknov | Europe Explorer",
    "description": "Descubre Rumburk, en el saliente de Šluknov: la capilla barroca de Loreto, el antiguo monasterio capuchino, casas tradicionales y la torre de Dymník.",
    "kicker": "Una ciudad fronteriza con un notable legado barroco",
    "lead": "En el extremo norte de Bohemia, Rumburk creció gracias al comercio con Sajonia, los oficios textiles y las peregrinaciones. Su gran joya es la capilla barroca de Loreto.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Rumburk, Loreto y el paisaje de Šluknov.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Rumburk – comercio, tejedores y peregrinación barroca",
    "factLabel": "¿Sabías que…?",
    "fact": "La capilla de Loreto de Rumburk se construyó entre 1704 y 1709 y es uno de los ejemplos barrocos más notables de su tipo en Chequia.",
    "imageAlt": "La plaza Lužické de Rumburk con su columna mariana y edificios históricos",
    "back": "Volver a Chequia",
    "story": "Rumburk aparece documentado en 1298 como mercado en el extremo norte de Bohemia; obtuvo el rango de ciudad en 1377. Su posición en el saliente de Šluknov favoreció el comercio con Sajonia y el tejido. El gremio local de tejedores de lino se fundó en 1515, y la industria textil marcó la vida de la ciudad durante siglos. Su monumento barroco más destacado es el conjunto capuchino, con la iglesia de San Lorenzo y la capilla de Loreto, construida entre 1704 y 1709. La decoración de estuco y esculturas sigue un modelo italiano; en el proyecto participó el arquitecto vienés Johann Lucas von Hildebrandt. En la plaza Lužické náměstí, una columna contra la peste de 1681, adornada después con santos, recuerda aquella época."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Rumburk – chapelle baroque de Lorette et tradition textile | Europe Explorer",
    "description": "Découvrez Rumburk, dans le saillant de Šluknov : la chapelle baroque de Lorette, l’ancien couvent des Capucins, les maisons à colombages et la tour du Dymník.",
    "kicker": "Une ville frontalière au remarquable héritage baroque",
    "lead": "À l’extrémité nord de la Bohême, Rumburk s’est développée grâce aux échanges avec la Saxe, aux métiers du textile et aux pèlerinages. Son joyau est la chapelle baroque de Lorette.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Rumburk, la chapelle de Lorette et le paysage de Šluknov.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Rumburk – commerce, tissage et pèlerinage baroque",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chapelle de Lorette de Rumburk fut construite entre 1704 et 1709 et compte parmi les édifices baroques de ce type les plus remarquables de Tchéquie.",
    "imageAlt": "La place Lužické à Rumburk avec sa colonne mariale et ses bâtiments historiques",
    "back": "Retour en Tchéquie",
    "story": "Rumburk est attestée dès 1298 comme bourg marchand à l’extrémité nord de la Bohême ; elle obtient le statut de ville en 1377. Sa situation dans le saillant de Šluknov favorise les échanges avec la Saxe et le tissage. La corporation des tisserands de lin est fondée en 1515 et marque la vie locale pendant des siècles. Le monument baroque majeur est l’ensemble capucin, avec l’église Saint-Laurent et la chapelle de Lorette, édifiée entre 1704 et 1709. Son décor de stucs et de sculptures s’inspire d’un modèle italien ; l’architecte viennois Johann Lucas von Hildebrandt participe aux projets. Sur la place Lužické náměstí, une colonne contre la peste de 1681, enrichie plus tard de statues de saints, rappelle cette époque."
  },
  "it": {
    "locale": "it_IT",
    "title": "Rumburk – la Loreto barocca e la tradizione tessile | Europe Explorer",
    "description": "Scopri Rumburk, nella propaggine di Šluknov: la cappella barocca di Loreto, l’antico convento cappuccino, le case tradizionali e la torre del Dymník.",
    "kicker": "Una città di confine dal notevole patrimonio barocco",
    "lead": "All’estremo nord della Boemia, Rumburk si è sviluppata grazie agli scambi con la Sassonia, all’artigianato tessile e ai pellegrinaggi. Il suo gioiello è la cappella barocca di Loreto.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Rumburk, la Loreto e il paesaggio di Šluknov.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Rumburk – commercio, tessitura e pellegrinaggio barocco",
    "factLabel": "Lo sapevi?",
    "fact": "La cappella di Loreto di Rumburk fu costruita tra il 1704 e il 1709 ed è uno degli esempi barocchi più notevoli del suo genere in Cechia.",
    "imageAlt": "Piazza Lužické a Rumburk con la colonna mariana e gli edifici storici",
    "back": "Torna in Cechia",
    "story": "Rumburk è documentata dal 1298 come mercato all’estremità settentrionale della Boemia; ottenne lo status di città nel 1377. La posizione nella propaggine di Šluknov favorì gli scambi con la Sassonia e la tessitura. La corporazione dei tessitori di lino nacque nel 1515 e segnò la vita locale per secoli. Il monumento barocco più importante è il complesso cappuccino con la chiesa di San Lorenzo e la cappella di Loreto, costruita tra il 1704 e il 1709. La decorazione in stucco e le sculture seguono un modello italiano; al progetto contribuì l’architetto viennese Johann Lucas von Hildebrandt. In piazza Lužické náměstí, una colonna contro la peste del 1681, arricchita in seguito da statue di santi, ricorda quell’epoca."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Rumburk – barokke Loreto-kapel en textielgeschiedenis | Europe Explorer",
    "description": "Ontdek Rumburk in de Šluknov-uitloper: de barokke Loreto-kapel, het voormalige kapucijnenklooster, vakwerkhuizen en de uitkijktoren op de Dymník.",
    "kicker": "Een grensstad met een bijzonder barok erfgoed",
    "lead": "In de noordelijkste hoek van Bohemen groeide Rumburk door handel met Saksen, textielambachten en bedevaart. De opvallendste bezienswaardigheid is de barokke Loreto-kapel.",
    "support": "Ontdek het historische centrum van Rumburk, de Loreto-kapel en het landschap van Šluknov op de Europe Explorer-kaart.",
    "cta": "Verkennen op de kaart",
    "storyTitle": "Rumburk – handel, wevers en barokke bedevaart",
    "factLabel": "Wist je dat?",
    "fact": "De Loreto-kapel van Rumburk werd tussen 1704 en 1709 gebouwd en behoort tot de bijzonderste barokke Loreto-gebouwen in Tsjechië.",
    "imageAlt": "Het Lužické náměstí in Rumburk met de Mariakolom en historische gebouwen",
    "back": "Terug naar Tsjechië",
    "story": "Rumburk wordt al in 1298 vermeld als marktplaats aan de noordrand van Bohemen; in 1377 kreeg het stadsrechten. De ligging in de Šluknov-uitloper bevorderde de handel met Saksen en het weven. Het linnenweversgilde werd al in 1515 opgericht en bepaalde eeuwenlang het plaatselijke leven. Het belangrijkste barokke monument is het kapucijnenklooster met de Sint-Laurentiuskerk en de Loreto-kapel, gebouwd tussen 1704 en 1709. Het stuc- en beeldhouwwerk volgt een Italiaans voorbeeld; de Weense architect Johann Lucas von Hildebrandt werkte mee aan het ontwerp. Op het Lužické náměstí herinnert een pestzuil uit 1681, later aangevuld met heiligenbeelden, aan die periode. De vakwerkhuizen in de Šmilovského-straat bewaren de ambachtelijke geschiedenis."
  }
}
function escapeHtml(value='') { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])) }
function mapUrl(lang) { const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }); return '/?' + params.toString() }

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' class="active" aria-current="page"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'TouristDestination', name:'Rumburk', description:t.description, url:canonical, touristType:['Cultural tourism','Architecture','History'], geo:{ '@type':'GeoCoordinates', latitude:Number(CENTER.lat), longitude:Number(CENTER.lon) } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:'Europe Explorer', item:SITE + '/' + lang },
      { '@type':'ListItem', position:2, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
      { '@type':'ListItem', position:3, name:REGION[lang], item:SITE + '/' + lang + region.route },
      { '@type':'ListItem', position:4, name:'Rumburk', item:canonical }
    ]}
  ]
  const html = '<!doctype html>\n<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '"><meta name="robots" content="index,follow,max-image-preview:large">\n' +
    '<link rel="canonical" href="' + canonical + '">' + alternates + '<link rel="alternate" hreflang="x-default" href="' + SITE + '/cs' + SLUG + '">\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script>\n' +
    '<style>\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Rumburk</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Rumburk</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="572" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
