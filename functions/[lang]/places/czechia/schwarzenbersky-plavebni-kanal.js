const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/schwarzenbersky-plavebni-kanal'
const CENTER = { lat: '48.8190775', lon: '13.8729061', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Čechy', de: 'Südböhmen', en: 'South Bohemia',
  es: 'Bohemia del Sur', fr: 'Bohême du Sud',
  it: 'Boemia meridionale', nl: 'Zuid-Bohemen'
}
const REGION_PATH = '/places/czechia/south-bohemia'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/93/GuentherZ_2005-04-24_0194_Jeleni_Vrchy_Schwarzenbergkanal_Tunneleingang.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:GuentherZ_2005-04-24_0194_Jeleni_Vrchy_Schwarzenbergkanal_Tunneleingang.jpg',
  author: 'GuentherZ',
  license: 'Public domain (author release)',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self'
}
const T = {
  cs: {
    locale: 'cs_CZ', name: 'Schwarzenberský plavební kanál',
    title: 'Schwarzenberský plavební kanál – technický div Šumavy | Europe Explorer',
    description: 'Poznejte Schwarzenberský plavební kanál: vodní dílo Josefa Rosenauera, které překonalo evropské rozvodí a dopravovalo šumavské dřevo do Vídně.',
    kicker: 'Vodní cesta, která překonala evropské rozvodí',
    lead: 'Na Šumavě vzniklo dílo, které dokázalo odvádět vodu přes hlavní evropské rozvodí a dopravovat dřevo z horských lesů až k Dunaji.',
    support: 'Na mapě Europe Exploreru prozkoumejte polohu kanálu, tunel u Jeleních Vrchů a okolní šumavskou krajinu.',
    cta: 'Prozkoumat kanál na mapě',
    storyTitle: 'Odvážná vodní cesta přes hranici dvou úmoří',
    factLabel: 'Věděli jste?',
    fact: 'Tunel pod Jelenskou horou měřil původně přibližně 419 metrů a vznikl při druhé etapě stavby v letech 1821–1823.',
    imageAlt: 'Kamenný portál tunelu Schwarzenberského plavebního kanálu u Jeleních Vrchů',
    story: 'Schwarzenberský plavební kanál vznikl z potřeby dopravit dřevo z odlehlých šumavských lesů do měst, kde ho byl nedostatek. Lesní inženýr Josef Rosenauer předložil svůj odvážný návrh schwarzenberskému panství v 70. letech 18. století; stavba začala roku 1789. Starší úsek byl dokončen roku 1793 a v letech 1821–1823 přibyla nová část s tunelem pod Jelenskou horou. Tunel u Jeleních Vrchů, původně dlouhý asi 419 metrů, patří k nejpůsobivějším místům celé trasy. Kanál o délce přibližně 44 kilometrů překonal hlavní evropské rozvodí: vodu z povodí Vltavy přivedl k řece Große Mühl a dále do Dunaje, po němž dřevo mířilo do Vídně. Kamenné koryto, stavidla, propusti a akvadukty dnes připomínají mimořádnou technickou vynalézavost i náročnou práci lidí v šumavských lesích.',
    back: 'Zpět do Jižních Čech'
  },
  de: {
    locale: 'de_DE', name: 'Schwarzenbergscher Schwemmkanal',
    title: 'Schwarzenbergscher Schwemmkanal – Meisterwerk im Böhmerwald | Europe Explorer',
    description: 'Entdecken Sie den Schwarzenbergschen Schwemmkanal: Rosenauers Wasserbauwerk über die europäische Wasserscheide und einstiger Holzweg nach Wien.',
    kicker: 'Ein Wasserweg über die europäische Wasserscheide',
    lead: 'Im Böhmerwald entstand ein Wasserbauwerk, das Holz aus den Bergwäldern über die Hauptwasserscheide bis zur Donau brachte.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte den Kanal, den Tunnel bei Jelení Vrchy und die Landschaft des Böhmerwaldes.',
    cta: 'Kanal auf der Karte entdecken',
    storyTitle: 'Ein kühner Wasserweg zwischen zwei Flusssystemen',
    factLabel: 'Schon gewusst?',
    fact: 'Der Tunnel unter dem Jelení-Berg war ursprünglich rund 419 Meter lang und entstand in der zweiten Bauphase von 1821 bis 1823.',
    imageAlt: 'Steinernes Tunnelportal des Schwarzenbergschen Schwemmkanals bei Jelení Vrchy',
    story: 'Der Schwarzenbergsche Schwemmkanal brachte Holz aus den Wäldern des Böhmerwaldes in Städte mit Brennstoffmangel. Forstingenieur Josef Rosenauer legte dem Fürsten Schwarzenberg den Entwurf in den 1770er-Jahren vor; 1789 begann der Bau. Der ältere Abschnitt war 1793 fertig. Von 1821 bis 1823 kam die Erweiterung mit dem Tunnel unter dem Jelení-Berg hinzu. Der ursprünglich etwa 419 Meter lange Tunnel bei Jelení Vrchy zählt zu den markantesten Bauwerken. Der rund 44 Kilometer lange Kanal überwand die europäische Hauptwasserscheide: Wasser aus dem Moldaugebiet floss zur Großen Mühl und weiter zur Donau, auf der das Holz bis Wien gelangte. Das steinerne Gerinne, Schleusen und Aquädukte zeugen von technischer Kühnheit und harter Arbeit im Wald.',
    back: 'Zurück nach Südböhmen'
  },
  en: {
    locale: 'en_US', name: 'Schwarzenberg Canal',
    title: 'Schwarzenberg Canal – an engineering landmark in Šumava | Europe Explorer',
    description: 'Discover the Schwarzenberg Canal, Josef Rosenauer’s remarkable waterway across the European watershed, once used to float timber towards Vienna.',
    kicker: 'A waterway that crossed the European watershed',
    lead: 'In the Bohemian Forest, an ingenious canal carried timber from mountain forests across the continental divide and towards the Danube.',
    support: 'Explore the canal, the tunnel at Jelení Vrchy and the surrounding Bohemian Forest on the Europe Explorer map.',
    cta: 'Explore the canal on the map',
    storyTitle: 'A daring waterway between two river basins',
    factLabel: 'Did you know?',
    fact: 'The tunnel beneath Jelení Mountain was originally about 419 metres long and was built during the canal’s second construction phase, from 1821 to 1823.',
    imageAlt: 'Stone entrance portal of the Schwarzenberg Canal tunnel near Jelení Vrchy',
    story: 'The Schwarzenberg Canal carried timber from the Bohemian Forest to towns where fuel was scarce. Forestry engineer Josef Rosenauer presented his plan to the Schwarzenberg estate in the 1770s; construction began in 1789. The older section was completed in 1793. From 1821 to 1823, an extension added a tunnel beneath Jelení Mountain. Originally about 419 metres long, the tunnel at Jelení Vrchy is a striking feature. The canal, roughly 44 kilometres long, crossed the main European watershed: water from the Vltava basin flowed towards the Große Mühl and then the Danube, along which timber continued to Vienna. Its stone channel, sluices and aqueducts still reveal the ingenuity of the design and the demanding work carried out in the Bohemian Forest.',
    back: 'Back to South Bohemia'
  },
  es: {
    locale: 'es_ES', name: 'Canal de Schwarzenberg',
    title: 'Canal de Schwarzenberg – ingeniería histórica de Šumava | Europe Explorer',
    description: 'Descubre el canal de Schwarzenberg, la obra de Josef Rosenauer que cruzó la divisoria europea para transportar madera hacia el Danubio y Viena.',
    kicker: 'Un canal que cruzó la divisoria europea',
    lead: 'En los bosques de Šumava se construyó una vía de agua capaz de salvar la divisoria continental y llevar madera hasta el Danubio.',
    support: 'Explora en el mapa Europe Explorer el canal, el túnel de Jelení Vrchy y el paisaje de Šumava.',
    cta: 'Explorar el canal en el mapa',
    storyTitle: 'Una vía de agua entre dos cuencas fluviales',
    factLabel: '¿Sabías que…?',
    fact: 'El túnel bajo el monte Jelení tenía originalmente unos 419 metros y se construyó durante la segunda fase de las obras, entre 1821 y 1823.',
    imageAlt: 'Portal de piedra del túnel del canal de Schwarzenberg cerca de Jelení Vrchy',
    story: 'El canal de Schwarzenberg llevó madera desde los bosques de Šumava hasta ciudades donde escaseaba el combustible. El ingeniero forestal Josef Rosenauer presentó su proyecto a los Schwarzenberg en la década de 1770; las obras comenzaron en 1789. El tramo antiguo terminó en 1793. Entre 1821 y 1823 se añadió un túnel bajo el monte Jelení. Con unos 419 metros, el túnel de Jelení Vrchy es uno de los puntos más singulares del recorrido. El canal, de unos 44 kilómetros, cruzaba la divisoria europea: llevaba agua de la cuenca del Moldava hacia el río Große Mühl y después al Danubio, por donde la madera llegaba a Viena. Su cauce de piedra, compuertas y acueductos muestran la audacia técnica de la obra y el duro trabajo en los bosques de Šumava.',
    back: 'Volver a Bohemia del Sur'
  },
  fr: {
    locale: 'fr_FR', name: 'Canal de flottage Schwarzenberg',
    title: 'Canal Schwarzenberg – prouesse technique de la Šumava | Europe Explorer',
    description: 'Découvrez le canal Schwarzenberg, conçu par Josef Rosenauer pour franchir la ligne de partage des eaux et acheminer le bois vers le Danube.',
    kicker: 'Un canal au-delà de la ligne de partage des eaux',
    lead: 'Dans la forêt de Bohême, un ouvrage ingénieux a permis de transporter le bois des montagnes en franchissant la grande ligne de partage des eaux.',
    support: 'Explorez sur la carte Europe Explorer le canal, le tunnel de Jelení Vrchy et les paysages de la Šumava.',
    cta: 'Explorer le canal sur la carte',
    storyTitle: 'Une voie d’eau audacieuse entre deux bassins',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le tunnel sous le mont Jelení mesurait à l’origine environ 419 mètres ; il fut construit lors de la seconde phase des travaux, de 1821 à 1823.',
    imageAlt: 'Portail en pierre du tunnel du canal Schwarzenberg près de Jelení Vrchy',
    story: 'Le canal Schwarzenberg transportait le bois des forêts de la Šumava vers les villes où le combustible manquait. L’ingénieur forestier Josef Rosenauer présenta son projet aux Schwarzenberg dans les années 1770 ; les travaux commencèrent en 1789. Le premier tronçon fut achevé en 1793. De 1821 à 1823, un prolongement ajouta le tunnel sous le mont Jelení. Long d’environ 419 mètres, le tunnel de Jelení Vrchy est l’un des ouvrages marquants du parcours. Le canal, long d’environ 44 kilomètres, franchissait la ligne de partage des eaux : il conduisait l’eau du bassin de la Vltava vers la Große Mühl, puis le Danube, par lequel le bois gagnait Vienne. Son lit de pierre, ses vannes et ses aqueducs témoignent de l’ingéniosité du projet et du travail accompli dans la forêt.',
    back: 'Retour en Bohême du Sud'
  },
  it: {
    locale: 'it_IT', name: 'Canale di Schwarzenberg',
    title: 'Canale di Schwarzenberg – ingegneria storica della Selva Boema | Europe Explorer',
    description: 'Scopri il canale di Schwarzenberg, l’opera di Josef Rosenauer che superò lo spartiacque europeo per trasportare legname verso il Danubio.',
    kicker: 'Un canale oltre lo spartiacque europeo',
    lead: 'Nella Selva Boema fu realizzata una via d’acqua capace di superare lo spartiacque continentale e portare il legname fino al Danubio.',
    support: 'Esplora sulla mappa Europe Explorer il canale, il tunnel di Jelení Vrchy e i paesaggi della Selva Boema.',
    cta: 'Esplora il canale sulla mappa',
    storyTitle: 'Una via d’acqua tra due bacini fluviali',
    factLabel: 'Lo sapevi?',
    fact: 'Il tunnel sotto il monte Jelení era originariamente lungo circa 419 metri e fu costruito nella seconda fase dei lavori, tra il 1821 e il 1823.',
    imageAlt: 'Portale in pietra del tunnel del canale di Schwarzenberg vicino a Jelení Vrchy',
    story: 'Il canale di Schwarzenberg trasportava il legname dalle foreste della Selva Boema verso città in cui il combustibile scarseggiava. L’ingegnere forestale Josef Rosenauer presentò il progetto agli Schwarzenberg negli anni Settanta del Settecento; i lavori iniziarono nel 1789. Il tratto più antico fu completato nel 1793. Tra il 1821 e il 1823 fu aggiunto il tunnel sotto il monte Jelení. Lungo circa 419 metri, il tunnel presso Jelení Vrchy è uno dei punti più suggestivi del percorso. Il canale, lungo circa 44 chilometri, superava lo spartiacque europeo: portava l’acqua dal bacino della Moldava verso la Große Mühl e poi nel Danubio, lungo il quale il legname raggiungeva Vienna. Il letto in pietra, le chiuse e gli acquedotti mostrano l’ingegno dell’opera e la fatica del lavoro nei boschi.',
    back: 'Torna in Boemia meridionale'
  },
  nl: {
    locale: 'nl_NL', name: 'Schwarzenbergkanaal',
    title: 'Schwarzenbergkanaal – technisch erfgoed in het Bohemer Woud | Europe Explorer',
    description: 'Ontdek het Schwarzenbergkanaal, het ingenieuze waterwerk van Josef Rosenauer dat de Europese waterscheiding overstak op weg naar de Donau.',
    kicker: 'Een kanaal over de Europese waterscheiding',
    lead: 'In het Bohemer Woud werd een waterweg aangelegd die hout uit bergbossen over de waterscheiding naar de Donau kon voeren.',
    support: 'Ontdek op de Europe Explorer-kaart het kanaal, de tunnel bij Jelení Vrchy en het landschap van het Bohemer Woud.',
    cta: 'Ontdek het kanaal op de kaart',
    storyTitle: 'Een gedurfde waterweg tussen twee stroomgebieden',
    factLabel: 'Wist je dat?',
    fact: 'De tunnel onder de Jelení-berg was oorspronkelijk ongeveer 419 meter lang en werd gebouwd tijdens de tweede bouwfase van 1821 tot 1823.',
    imageAlt: 'Stenen tunnelportaal van het Schwarzenbergkanaal bij Jelení Vrchy',
    story: 'Het Schwarzenbergkanaal vervoerde hout uit de bossen van het Bohemer Woud naar steden waar brandstof schaars was. Bosbouwkundig ingenieur Josef Rosenauer presenteerde zijn plan in de jaren 1770 aan het Schwarzenbergse domein; de bouw begon in 1789. Het oude gedeelte was in 1793 gereed. Van 1821 tot 1823 kwam er een uitbreiding met een tunnel onder de Jelení-berg. De tunnel bij Jelení Vrchy was oorspronkelijk ongeveer 419 meter lang en is een opvallend bouwwerk langs de route. Het kanaal, circa 44 kilometer lang, stak de Europese waterscheiding over: water uit het Moldaugebied werd naar de Große Mühl en vervolgens de Donau geleid, waarlangs het hout naar Wenen kon. De stenen bedding, sluizen en aquaducten tonen de vindingrijkheid van het ontwerp en het zware werk in de bossen.',
    back: 'Terug naar Zuid-Bohemen'
  }
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'TouristAttraction', name:t.name, alternateName:['Schwarzenberský plavební kanál','Schwarzenbergscher Schwemmkanal','Schwarzenberg Canal'], description:t.description, url:canonical, image:PHOTO.src, geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)}, address:{'@type':'PostalAddress',addressLocality:'Jelení Vrchy, Nová Pec',addressRegion:'Jihočeský kraj',addressCountry:'CZ'} },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia' },
      { '@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem',position:3,name:t.name,item:canonical }
    ]}
  ]
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + esc(t.title) + '</title><meta name="description" content="' + esc(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + esc(t.title) + '"><meta property="og:description" content="' + esc(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script>',
    '<style>',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/' + lang + '/places/czechia">' + esc(COUNTRY[lang].toUpperCase()) + '</a><span aria-hidden="true">/</span><a href="/' + lang + REGION_PATH + '">' + esc(REGION[lang]) + '</a><span aria-hidden="true">/</span><span>' + esc(t.name) + '</span></div></div><div class="hero-grid">',
    '<div class="copy"><div class="kicker">' + esc(t.kicker) + '</div><h1>' + esc(t.name) + '</h1><p class="lead">' + esc(t.lead) + '</p><p class="map-support">' + esc(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + esc(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure><img class="hero-photo" src="' + PHOTO.src + '" width="600" height="398" alt="' + esc(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + esc(t.storyTitle) + '</h2><p>' + esc(t.story) + '</p><div class="fact"><strong>' + esc(t.factLabel) + '</strong> ' + esc(t.fact) + '</div></article></section></main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + REGION_PATH + '">' + esc(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
