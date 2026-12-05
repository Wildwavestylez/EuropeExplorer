const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/moravsky-kras'
const NAME = 'Moravský kras'
const CENTER = { lat: 49.3636, lon: 16.7089, zoom: 12 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Morkras1001.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Morkras1001.jpg',
  author: 'Pixelfix',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Moravský kras – jeskyně, propast Macocha a podzemní řeka Punkva | Europe Explorer',
    description: 'Objevte Moravský kras: chráněnou krajinnou oblast vápencových skal, hlubokých žlebů, jeskyní, propasti Macocha a podzemní řeky Punkvy.',
    kicker: 'Pod povrchem se otevírá celý jiný svět',
    hook: 'Moravský kras je kraj vápencových skal, hlubokých údolí a podzemních prostor, v nichž voda po tisíciletí modelovala jednu z nejpozoruhodnějších krajin střední Evropy.',
    support: 'Mapa Europe Exploreru otevírá širší oblast Moravského krasu. Přibližte ji a objevujte jednotlivé přírodní zajímavosti i místa v okolí.',
    cta: 'Prozkoumat Moravský kras na mapě',
    storyTitle: 'Krajina, kterou voda vytvářela pod zemí i na povrchu',
    story: 'Moravský kras patří k nejvýznamnějším krasovým oblastem střední Evropy. V devonských vápencích tu voda vytvořila rozsáhlý systém jeskyní, propastí, ponorů a podzemních toků. Nejznámější částí je okolí propasti Macocha, jejíž dno leží přibližně 138 metrů pod horním okrajem. Právě zde se propojuje povrchový svět s podzemní cestou říčky Punkvy, která protéká Punkevními jeskyněmi. Krajinu dotvářejí hluboké kaňonovité žleby, skalní stěny, lesy i další jeskynní systémy – od Sloupsko-šošůvských jeskyní přes Balcarku až po Výpustek. Chráněná krajinná oblast byla vyhlášena v roce 1956 a chrání nejen geologické útvary, ale také cenné lesní a vodní biotopy. Moravský kras proto není jen cílem pro návštěvu jedné slavné propasti: je to rozsáhlá krajina, kterou stojí za to poznávat pomalu, nad zemí i pod ní.',
    factLabel: 'Věděli jste?',
    fact: 'Propast Macocha je hluboká přibližně 138 metrů. Říčka Punkva se objevuje na jejím dně a pokračuje podzemím Punkevních jeskyní.',
    tag: 'PŘÍRODNÍ OBLAST',
    back: 'Zpět na Českou republiku',
    imageAlt: 'Propast Macocha v chráněné krajinné oblasti Moravský kras'
  },
  de: {
    locale: 'de_DE',
    title: 'Mährischer Karst – Höhlen, Macocha-Schlucht und unterirdische Punkva | Europe Explorer',
    description: 'Entdecken Sie den Mährischen Karst mit Kalksteinfelsen, tiefen Schluchten, Höhlen, der Macocha-Schlucht und dem unterirdischen Fluss Punkva.',
    kicker: 'Unter der Oberfläche beginnt eine andere Welt',
    hook: 'Der Mährische Karst ist eine Landschaft aus Kalksteinfelsen, tiefen Tälern und unterirdischen Räumen, die das Wasser über Jahrtausende geformt hat.',
    support: 'Die Europe-Explorer-Karte öffnet einen weiten Ausschnitt des Mährischen Karsts. Zoomen Sie näher heran und entdecken Sie Naturwunder und Orte in der Umgebung.',
    cta: 'Mährischen Karst auf der Karte entdecken',
    storyTitle: 'Eine Landschaft, geformt vom Wasser über und unter der Erde',
    story: 'Der Mährische Karst zählt zu den bedeutendsten Karstgebieten Mitteleuropas. In den devonischen Kalksteinen hat das Wasser ein weit verzweigtes System aus Höhlen, Schluchten, Dolinen und unterirdischen Flussläufen geschaffen. Am bekanntesten ist die Umgebung der Macocha-Schlucht, deren Grund rund 138 Meter unter dem oberen Rand liegt. Hier verbindet sich die sichtbare Landschaft mit dem unterirdischen Lauf der Punkva, die durch die Punkva-Höhlen fließt. Das Gebiet prägen außerdem tiefe, canyonartige Täler, Felswände, Wälder und weitere Höhlensysteme – von den Sloup-Šošůvka-Höhlen über die Balcarka-Höhle bis zur Výpustek-Höhle. Das Landschaftsschutzgebiet wurde 1956 ausgewiesen und schützt neben den geologischen Formen auch wertvolle Wald- und Wasserlebensräume. Der Mährische Karst ist deshalb weit mehr als ein Ausflugsziel rund um eine berühmte Schlucht: Es ist eine weitläufige Landschaft, die sich über und unter der Erde entdecken lässt.',
    factLabel: 'Schon gewusst?',
    fact: 'Die Macocha-Schlucht ist etwa 138 Meter tief. Am Grund tritt die Punkva zutage und fließt anschließend durch die Punkva-Höhlen.',
    tag: 'NATURLANDSCHAFT',
    back: 'Zurück zu Tschechien',
    imageAlt: 'Die Macocha-Schlucht im Landschaftsschutzgebiet Mährischer Karst'
  },
  en: {
    locale: 'en_US',
    title: 'Moravian Karst – caves, the Macocha Abyss and the underground Punkva River | Europe Explorer',
    description: 'Explore the Moravian Karst, a protected limestone landscape of deep gorges, caves, the Macocha Abyss and the underground Punkva River.',
    kicker: 'A different world begins beneath the surface',
    hook: 'The Moravian Karst is a landscape of limestone cliffs, deep valleys and underground chambers shaped by water over thousands of years.',
    support: 'The Europe Explorer map opens across the wider Moravian Karst area. Zoom in to discover individual natural landmarks and places nearby.',
    cta: 'Explore the Moravian Karst on the map',
    storyTitle: 'A landscape shaped by water above and below ground',
    story: 'The Moravian Karst is one of Central Europe’s most significant karst regions. Over time, water has carved an extensive network of caves, abysses, sinkholes and underground streams into its Devonian limestone. Its best-known feature is the Macocha Abyss, whose floor lies about 138 metres below the rim. Here, the surface landscape meets the underground course of the Punkva River, which flows through the Punkva Caves. The area is also marked by deep canyon-like valleys, rocky walls, forests and other cave systems, including the Sloup-Šošůvka Caves, Balcarka Cave and Výpustek Cave. The protected landscape area was established in 1956 to safeguard not only its remarkable geology but also valuable forest and aquatic habitats. The Moravian Karst is therefore much more than a destination for seeing one famous abyss: it is a broad natural landscape worth exploring slowly, both above and below ground.',
    factLabel: 'Did you know?',
    fact: 'The Macocha Abyss is about 138 metres deep. The Punkva River emerges at its bottom before continuing through the Punkva Caves.',
    tag: 'NATURAL AREA',
    back: 'Back to Czechia',
    imageAlt: 'The Macocha Abyss in the Moravian Karst Protected Landscape Area'
  },
  es: {
    locale: 'es_ES',
    title: 'Karst de Moravia – cuevas, abismo de Macocha y río subterráneo Punkva | Europe Explorer',
    description: 'Descubre el Karst de Moravia, un paisaje protegido de caliza, gargantas, cuevas, el abismo de Macocha y el río subterráneo Punkva.',
    kicker: 'Bajo la superficie comienza otro mundo',
    hook: 'El Karst de Moravia es un paisaje de rocas calizas, valles profundos y espacios subterráneos modelados por el agua durante miles de años.',
    support: 'El mapa de Europe Explorer muestra una vista amplia del Karst de Moravia. Acércate para descubrir sus lugares naturales y los puntos de interés cercanos.',
    cta: 'Explorar el Karst de Moravia en el mapa',
    storyTitle: 'Un paisaje modelado por el agua, sobre y bajo tierra',
    story: 'El Karst de Moravia es una de las regiones kársticas más importantes de Europa Central. En las calizas del Devónico, el agua ha creado una extensa red de cuevas, simas, sumideros y cursos subterráneos. Su lugar más conocido es el abismo de Macocha, cuyo fondo se encuentra a unos 138 metros por debajo del borde superior. Allí, el paisaje exterior se conecta con el recorrido subterráneo del río Punkva, que atraviesa las cuevas de Punkva. La zona también se caracteriza por gargantas profundas, paredes rocosas, bosques y otros sistemas de cuevas, como las de Sloup-Šošůvka, Balcarka y Výpustek. El área protegida se declaró en 1956 para conservar tanto sus formaciones geológicas como valiosos hábitats forestales y acuáticos. Por eso, el Karst de Moravia es mucho más que una excursión a un abismo famoso: es un paisaje natural amplio que merece explorarse con calma, tanto en la superficie como bajo tierra.',
    factLabel: '¿Sabías que…?',
    fact: 'El abismo de Macocha tiene unos 138 metros de profundidad. En su fondo aparece el río Punkva, que continúa por las cuevas de Punkva.',
    tag: 'ESPACIO NATURAL',
    back: 'Volver a Chequia',
    imageAlt: 'El abismo de Macocha en el área protegida del Karst de Moravia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Karst morave – grottes, gouffre de Macocha et rivière souterraine Punkva | Europe Explorer',
    description: 'Découvrez le Karst morave, un paysage calcaire protégé de gorges profondes, de grottes, du gouffre de Macocha et de la rivière Punkva.',
    kicker: 'Sous la surface commence un autre monde',
    hook: 'Le Karst morave est un paysage de falaises calcaires, de vallées profondes et de salles souterraines sculptées par l’eau au fil des millénaires.',
    support: 'La carte Europe Explorer présente une vue d’ensemble du Karst morave. Zoomez pour découvrir ses sites naturels et les lieux des environs.',
    cta: 'Explorer le Karst morave sur la carte',
    storyTitle: 'Un paysage façonné par l’eau, en surface et sous terre',
    story: 'Le Karst morave est l’une des régions karstiques les plus remarquables d’Europe centrale. Dans les calcaires du Dévonien, l’eau a creusé un vaste réseau de grottes, de gouffres, de pertes et de cours d’eau souterrains. Son site le plus célèbre est le gouffre de Macocha, dont le fond se trouve à environ 138 mètres sous le bord supérieur. C’est ici que le paysage visible rejoint le cours souterrain de la rivière Punkva, qui traverse les grottes de Punkva. La région est également marquée par de profondes vallées encaissées, des parois rocheuses, des forêts et d’autres réseaux souterrains, notamment les grottes de Sloup-Šošůvka, de Balcarka et de Výpustek. Le paysage protégé a été créé en 1956 afin de préserver ses formations géologiques ainsi que de précieux habitats forestiers et aquatiques. Le Karst morave ne se résume donc pas à la visite d’un gouffre célèbre : c’est un vaste territoire naturel à découvrir lentement, au-dessus comme au-dessous du sol.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le gouffre de Macocha atteint environ 138 mètres de profondeur. La rivière Punkva apparaît à son fond avant de poursuivre son cours dans les grottes de Punkva.',
    tag: 'ESPACE NATUREL',
    back: 'Retour en Tchéquie',
    imageAlt: 'Le gouffre de Macocha dans le paysage protégé du Karst morave'
  },
  it: {
    locale: 'it_IT',
    title: 'Carso moravo – grotte, abisso di Macocha e fiume sotterraneo Punkva | Europe Explorer',
    description: 'Scopri il Carso moravo, un paesaggio calcareo protetto con gole profonde, grotte, l’abisso di Macocha e il fiume sotterraneo Punkva.',
    kicker: 'Sotto la superficie comincia un altro mondo',
    hook: 'Il Carso moravo è un paesaggio di pareti calcaree, valli profonde e ambienti sotterranei modellati dall’acqua nel corso di millenni.',
    support: 'La mappa di Europe Explorer mostra un’ampia veduta del Carso moravo. Avvicinati per scoprire i singoli luoghi naturali e le attrazioni vicine.',
    cta: 'Esplora il Carso moravo sulla mappa',
    storyTitle: 'Un paesaggio modellato dall’acqua, sopra e sotto terra',
    story: 'Il Carso moravo è una delle più importanti aree carsiche dell’Europa centrale. Nelle rocce calcaree del Devoniano l’acqua ha scavato un vasto sistema di grotte, abissi, inghiottitoi e corsi d’acqua sotterranei. Il luogo più famoso è l’abisso di Macocha, il cui fondo si trova circa 138 metri sotto il bordo superiore. Qui il paesaggio in superficie incontra il percorso sotterraneo del fiume Punkva, che attraversa le grotte di Punkva. La regione è caratterizzata anche da profonde gole, pareti rocciose, boschi e altri sistemi di grotte, tra cui quelle di Sloup-Šošůvka, Balcarka e Výpustek. L’area paesaggistica protetta è stata istituita nel 1956 per tutelare non soltanto le straordinarie formazioni geologiche, ma anche preziosi habitat forestali e acquatici. Il Carso moravo è quindi molto più di una meta per visitare un abisso famoso: è un vasto paesaggio naturale da esplorare con calma, sopra e sotto terra.',
    factLabel: 'Lo sapevi?',
    fact: 'L’abisso di Macocha è profondo circa 138 metri. Sul fondo riemerge il fiume Punkva, che prosegue nelle grotte di Punkva.',
    tag: 'AREA NATURALE',
    back: 'Torna alla Cechia',
    imageAlt: 'L’abisso di Macocha nell’area paesaggistica protetta del Carso moravo'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Moravische Karst – grotten, de Macocha-kloof en de ondergrondse Punkva | Europe Explorer',
    description: 'Ontdek de Moravische Karst: een beschermd kalksteenlandschap met diepe kloven, grotten, de Macocha-kloof en de ondergrondse rivier Punkva.',
    kicker: 'Onder het oppervlak begint een andere wereld',
    hook: 'De Moravische Karst is een landschap van kalksteenrotsen, diepe dalen en ondergrondse ruimten die in duizenden jaren door water zijn gevormd.',
    support: 'De kaart van Europe Explorer toont een ruim overzicht van de Moravische Karst. Zoom in om afzonderlijke natuurwonderen en plekken in de omgeving te ontdekken.',
    cta: 'Ontdek de Moravische Karst op de kaart',
    storyTitle: 'Een landschap gevormd door water, boven en onder de grond',
    story: 'De Moravische Karst behoort tot de belangrijkste karstgebieden van Centraal-Europa. In het Devoon-kalksteen heeft water een uitgebreid stelsel van grotten, afgronden, zinkgaten en ondergrondse beken uitgesleten. Het bekendste gebied is de Macocha-kloof, waarvan de bodem ongeveer 138 meter onder de bovenrand ligt. Hier sluit het zichtbare landschap aan op de ondergrondse loop van de rivier Punkva, die door de Punkva-grotten stroomt. Het gebied wordt ook gekenmerkt door diepe kloofdalen, rotswanden, bossen en andere grottenstelsels, waaronder de grotten van Sloup-Šošůvka, Balcarka en Výpustek. Het beschermde landschapsgebied werd in 1956 ingesteld om niet alleen de geologische vormen, maar ook waardevolle bos- en waterhabitats te beschermen. De Moravische Karst is daarom veel meer dan een uitstapje naar één beroemde afgrond: het is een uitgestrekt natuurgebied dat zowel boven als onder de grond rustig ontdekt kan worden.',
    factLabel: 'Wist je dat?',
    fact: 'De Macocha-kloof is ongeveer 138 meter diep. Onderaan komt de rivier Punkva tevoorschijn en stroomt zij verder door de Punkva-grotten.',
    tag: 'NATUURGEBIED',
    back: 'Terug naar Tsjechië',
    imageAlt: 'De Macocha-kloof in het beschermde landschapsgebied Moravische Karst'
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristDestination', name: NAME, alternateName: ['Moravian Karst', 'Mährischer Karst', 'Karst de Moravie', 'Carso moravo', 'Moravische Karst'], containedInPlace: { '@type': 'Country', name: 'Czechia' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: NAME, item: canonical }
    ]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:900px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:790px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px}.cta span{font-size:19px}.map-support{font-size:14px!important;margin-top:18px!important;color:#9eafb9!important}.hero-photo{max-width:1180px;margin:0 auto;padding:0 clamp(23px,7vw,100px) 28px}.hero-photo img{display:block;width:100%;height:auto;object-fit:contain}.hero-photo figcaption{margin-top:8px;color:#8fa0ad;font:11px 'DM Mono',monospace}.hero-photo a{color:#d8a36a;text-decoration:none}.story{max-width:900px;margin:0 auto;padding:36px clamp(23px,7vw,100px) 76px}.story-label{color:#e5a45f;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.story h2{font:600 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:10px 0 18px}.story>p:last-child{font-size:16px;line-height:1.85;color:#c3cdd3;margin:0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="copy">
<nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Moravský kras</span></nav>
<div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="hook map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
</div></section>
<figure class="hero-photo"><img src="${PHOTO.src}" width="3500" height="2333" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></figcaption></figure>
<section class="story"><p class="story-label">${escapeHtml(t.tag)}</p><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
