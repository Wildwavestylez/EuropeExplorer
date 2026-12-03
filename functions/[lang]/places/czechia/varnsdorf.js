import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/varnsdorf'
const CENTER = { lat: '50.9121494', lon: '14.6205708', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Hr%C3%A1dek%2C_Varnsdorf%2C_2025_%2801%29.jpg/960px-Hr%C3%A1dek%2C_Varnsdorf%2C_2025_%2801%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hrádek,_Varnsdorf,_2025_(01).jpg',
  author: 'Draceane',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' }
const COUNTRY = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Varnsdorf – Hrádek, textilní historie a Beethovenova Missa solemnis | Europe Explorer",
    "description": "Objevte Varnsdorf ve Šluknovském výběžku: rozhlednu Hrádek, barokní kostel sv. Petra a Pavla i nečekané hudební dědictví města.",
    "kicker": "Pohraniční město s nečekaným hudebním příběhem",
    "lead": "Varnsdorf vyrostl v údolí Mandavy na samé hranici se Saskem. Textilní průmysl mu přinesl růst, ale jeho příběh sahá od Beethovenovy hudby až k rozhledně Hrádek.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Varnsdorfu, Hrádek i krajinu Šluknovského výběžku.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Varnsdorf – průmyslové město s hudebním dědictvím",
    "factLabel": "Věděli jste?",
    "fact": "Rozhledna Hrádek měří 29 metrů a na vyhlídkovou plošinu vede 92 schodů. Stojí na vrchu vysokém 467 metrů.",
    "imageAlt": "Obnovená výletní restaurace a rozhledna Hrádek nad Varnsdorfem",
    "back": "Zpět na Česko",
    "story": "Varnsdorf vyrostl z několika osad v údolí Mandavy, těsně u hranic se Saskem. První písemná zmínka pochází z roku 1352. Roku 1849 se Starý Varnsdorf spojil s pěti okolními obcemi a vznikla největší vesnice tehdejší Rakouské říše s deseti tisíci obyvateli. Městská práva získal roku 1868 a jeho podobu pak utvářel textilní průmysl. Varnsdorf má ale i překvapivé hudební dědictví: v kostele sv. Petra a Pavla se roku 1830 uskutečnila liturgická premiéra Beethovenovy Missy solemnis. Roku 1872 zde vzniklo starokatolické biskupství. Nad městem se zvedá Hrádek, výletní restaurace s 29 metrů vysokou věží podle návrhu Antona Möllera. Veřejnosti se otevřela v květnu 1904 a její stavbu podpořili místní obyvatelé i kníže Lichtenštejn."
  },
  "de": {
    "locale": "de_DE",
    "title": "Varnsdorf – Hrádek, Textilgeschichte und Beethovens Missa solemnis | Europe Explorer",
    "description": "Entdecken Sie Varnsdorf im Schluckenauer Zipfel mit dem Aussichtsturm Hrádek, der Kirche St. Peter und Paul und einem überraschenden musikalischen Erbe.",
    "kicker": "Eine Grenzstadt mit überraschender Musikgeschichte",
    "lead": "Varnsdorf wuchs im Tal der Mandau direkt an der sächsischen Grenze. Die Textilindustrie brachte Wohlstand, doch die Stadt erzählt auch von Beethoven und dem Aussichtsturm Hrádek.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Varnsdorf, den Hrádek und die Landschaft des Schluckenauer Zipfels.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Varnsdorf – Industriestadt mit musikalischem Erbe",
    "factLabel": "Schon gewusst?",
    "fact": "Der Aussichtsturm Hrádek ist 29 Meter hoch. 92 Stufen führen zur Aussichtsplattform auf dem 467 Meter hohen Hügel.",
    "imageAlt": "Restauriertes Ausflugslokal Hrádek mit Aussichtsturm oberhalb von Varnsdorf",
    "back": "Zurück zu Tschechien",
    "story": "Varnsdorf entstand aus mehreren Siedlungen im Tal der Mandau, nahe der Grenze zu Sachsen. 1849 vereinigte sich Alt-Warnsdorf mit fünf Nachbarorten und wurde mit zehntausend Einwohnern zum größten Dorf des damaligen Kaisertums Österreich. 1868 erhielt Varnsdorf Stadtrecht; danach prägte die Textilindustrie sein Gesicht. Doch die Stadt hat auch ein überraschendes musikalisches Erbe: In der Kirche St. Peter und Paul fand 1830 die liturgische Uraufführung von Beethovens Missa solemnis statt. 1872 wurde hier ein altkatholisches Bistum gegründet. Über der Stadt erhebt sich der Hrádek, ein Ausflugslokal mit 29 Meter hohem Aussichtsturm nach Plänen von Anton Möller. Es öffnete im Mai 1904, unterstützt von Bürgern und Fürst Liechtenstein."
  },
  "en": {
    "locale": "en_US",
    "title": "Varnsdorf – Hrádek Lookout, Textile Heritage and Beethoven | Europe Explorer",
    "description": "Explore Varnsdorf in the Šluknov Hook, with the Hrádek lookout tower, the Church of St Peter and Paul and its surprising musical heritage.",
    "kicker": "A border town with an unexpected musical story",
    "lead": "Varnsdorf grew in the Mandava valley on the edge of Saxony. Textiles shaped its fortunes, but its story also reaches from Beethoven’s music to the hilltop Hrádek lookout.",
    "support": "Explore Varnsdorf’s historic centre, Hrádek and the wider Šluknov Hook on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Varnsdorf – an industrial town with a musical legacy",
    "factLabel": "Did you know?",
    "fact": "Hrádek’s lookout tower is 29 metres high, with 92 steps to its viewing platform on a hill rising 467 metres above sea level.",
    "imageAlt": "Restored Hrádek excursion restaurant and lookout tower above Varnsdorf",
    "back": "Back to Czechia",
    "story": "Varnsdorf grew from several settlements in the Mandava valley, close to the Saxon border. In 1849, Old Varnsdorf merged with five neighbouring communities, becoming the Austrian Empire’s largest village, with around ten thousand inhabitants. It received town status in 1868, and the textile industry shaped its identity. Yet Varnsdorf has an unexpected musical heritage: in 1830, the Church of St Peter and Paul hosted the liturgical premiere of Beethoven’s Missa solemnis. An Old Catholic bishopric was established here in 1872. Above the town stands Hrádek, an excursion restaurant with a 29-metre lookout tower designed by Anton Möller. It opened in May 1904 with support from residents and Prince Liechtenstein."
  },
  "es": {
    "locale": "es_ES",
    "title": "Varnsdorf – mirador Hrádek, historia textil y Beethoven | Europe Explorer",
    "description": "Descubre Varnsdorf, en el saliente de Šluknov: la torre mirador de Hrádek, la iglesia de San Pedro y San Pablo y su sorprendente legado musical.",
    "kicker": "Una ciudad fronteriza con una historia musical inesperada",
    "lead": "Varnsdorf creció en el valle del Mandava, junto a Sajonia. La industria textil marcó su desarrollo, pero su historia también conecta a Beethoven con el mirador de Hrádek.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Varnsdorf, Hrádek y el paisaje de Šluknov.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Varnsdorf – industria y patrimonio musical",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre mirador de Hrádek mide 29 metros y tiene 92 escalones. Se alza en una colina de 467 metros de altitud.",
    "imageAlt": "Restaurante panorámico Hrádek, restaurado, sobre Varnsdorf",
    "back": "Volver a Chequia",
    "story": "Varnsdorf nació de varios asentamientos en el valle del Mandava, junto a la frontera con Sajonia. En 1849, el antiguo Varnsdorf se unió a otras cinco localidades y se convirtió en el pueblo más grande del entonces Imperio austríaco, con unos diez mil habitantes. En 1868 obtuvo el título de ciudad y la industria textil definió su carácter. Pero Varnsdorf también guarda un legado musical singular: en 1830, la iglesia de San Pedro y San Pablo acogió el estreno litúrgico de la Missa solemnis de Beethoven. En 1872 se estableció aquí un obispado de la Iglesia católica antigua. Sobre la ciudad se alza Hrádek, un restaurante panorámico con una torre de 29 metros diseñada por Anton Möller. Abrió en mayo de 1904 con el apoyo de vecinos y del príncipe de Liechtenstein."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Varnsdorf – belvédère Hrádek, textile et Beethoven | Europe Explorer",
    "description": "Découvrez Varnsdorf, dans le saillant de Šluknov : la tour du Hrádek, l’église Saints-Pierre-et-Paul et un héritage musical inattendu.",
    "kicker": "Une ville frontalière à l’histoire musicale surprenante",
    "lead": "Varnsdorf s’est développé dans la vallée de la Mandava, au contact de la Saxe. Le textile a façonné la ville, mais son histoire relie aussi Beethoven au belvédère du Hrádek.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Varnsdorf, le Hrádek et le paysage de Šluknov.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Varnsdorf – industrie et héritage musical",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour panoramique du Hrádek mesure 29 mètres et compte 92 marches. Elle domine une colline culminant à 467 mètres.",
    "imageAlt": "Restaurant d’excursion Hrádek restauré et sa tour panoramique au-dessus de Varnsdorf",
    "back": "Retour en Tchéquie",
    "story": "Varnsdorf s’est développé à partir de plusieurs hameaux dans la vallée de la Mandava, près de la frontière saxonne. En 1849, le Vieux Varnsdorf fusionne avec cinq localités voisines et devient le plus grand village de l’Empire d’Autriche, avec dix mille habitants. La ville obtient ses droits municipaux en 1868, puis l’industrie textile façonne son identité. Mais Varnsdorf possède aussi un héritage musical inattendu : en 1830, l’église Saints-Pierre-et-Paul accueille la première liturgique de la Missa solemnis de Beethoven. Un évêché vieux-catholique est établi ici en 1872. Au-dessus de la ville se dresse le Hrádek, restaurant d’excursion doté d’une tour panoramique de 29 mètres, conçue par Anton Möller. Ouvert en mai 1904, il a été soutenu par les habitants et le prince de Liechtenstein."
  },
  "it": {
    "locale": "it_IT",
    "title": "Varnsdorf – torre panoramica Hrádek, industria tessile e Beethoven | Europe Explorer",
    "description": "Scopri Varnsdorf, nella propaggine di Šluknov: la torre panoramica Hrádek, la chiesa dei Santi Pietro e Paolo e un sorprendente patrimonio musicale.",
    "kicker": "Una città di confine con una storia musicale inattesa",
    "lead": "Varnsdorf si è sviluppata nella valle della Mandava, al confine con la Sassonia. L’industria tessile ne ha segnato il carattere, ma la sua storia arriva fino a Beethoven e alla torre Hrádek.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Varnsdorf, Hrádek e il paesaggio di Šluknov.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Varnsdorf – industria e patrimonio musicale",
    "factLabel": "Lo sapevi?",
    "fact": "La torre panoramica Hrádek è alta 29 metri e conta 92 gradini. Sorge su una collina che raggiunge i 467 metri.",
    "imageAlt": "Ristorante panoramico Hrádek restaurato con torre sopra Varnsdorf",
    "back": "Torna in Cechia",
    "story": "Varnsdorf nacque da diversi insediamenti nella valle della Mandava, vicino al confine con la Sassonia. Nel 1849 Starý Varnsdorf si fuse con cinque località vicine, diventando il villaggio più grande dell’Impero austriaco di allora, con diecimila abitanti. Nel 1868 ottenne lo status di città e l’industria tessile ne plasmò il carattere. Ma Varnsdorf custodisce anche un legame speciale con la musica: nel 1830 la chiesa dei Santi Pietro e Paolo ospitò la prima esecuzione liturgica della Missa solemnis di Beethoven. Nel 1872 fu istituito qui un vescovado veterocattolico. Sopra la città sorge Hrádek, un ristorante panoramico con torre di 29 metri progettata da Anton Möller. Aprì nel maggio 1904 grazie al sostegno degli abitanti e del principe del Liechtenstein."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Varnsdorf – uitkijktoren Hrádek, textielgeschiedenis en Beethoven | Europe Explorer",
    "description": "Ontdek Varnsdorf in de Šluknov-uitloper: de uitkijktoren Hrádek, de Sint-Petrus-en-Pauluskerk en een bijzonder muzikaal erfgoed.",
    "kicker": "Een grensstad met een onverwacht muzikaal verhaal",
    "lead": "Varnsdorf groeide in het dal van de Mandava, vlak bij Saksen. De textielindustrie vormde de stad, maar haar verhaal loopt ook van Beethoven naar de uitkijktoren Hrádek.",
    "support": "Ontdek het historische centrum van Varnsdorf, Hrádek en het landschap van Šluknov op de Europe Explorer-kaart.",
    "cta": "Verkennen op de kaart",
    "storyTitle": "Varnsdorf – industrie en muzikaal erfgoed",
    "factLabel": "Wist je dat?",
    "fact": "De uitkijktoren Hrádek is 29 meter hoog en telt 92 treden. Hij staat op een heuvel van 467 meter boven zeeniveau.",
    "imageAlt": "Gerestaureerd uitstaprestaurant Hrádek met uitkijktoren boven Varnsdorf",
    "back": "Terug naar Tsjechië",
    "story": "Varnsdorf groeide uit verschillende nederzettingen in het dal van de Mandava, vlak bij de grens met Saksen. In 1849 fuseerde Oud-Varnsdorf met vijf omliggende plaatsen en werd het met tienduizend inwoners het grootste dorp van het toenmalige Oostenrijkse keizerrijk. In 1868 kreeg Varnsdorf stadsrechten; daarna bepaalde de textielindustrie zijn karakter. Toch heeft de stad ook een bijzondere muzikale erfenis: in 1830 vond in de Sint-Petrus-en-Pauluskerk de liturgische première van Beethovens Missa solemnis plaats. In 1872 werd hier een oud-katholiek bisdom gevestigd. Boven de stad ligt Hrádek, een uitspanningsrestaurant met een 29 meter hoge uitkijktoren, ontworpen door Anton Möller. Het opende in mei 1904 met steun van inwoners en vorst Liechtenstein."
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
    { '@context':'https://schema.org', '@type':'TouristDestination', name:'Varnsdorf', description:t.description, url:canonical, touristType:['Cultural tourism','Architecture','History'], geo:{ '@type':'GeoCoordinates', latitude:Number(CENTER.lat), longitude:Number(CENTER.lon) } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:'Europe Explorer', item:SITE + '/' + lang },
      { '@type':'ListItem', position:2, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
      { '@type':'ListItem', position:3, name:REGION[lang], item:SITE + '/' + lang + region.route },
      { '@type':'ListItem', position:4, name:'Varnsdorf', item:canonical }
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
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Varnsdorf</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Varnsdorf</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="640" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
