const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/rostejn'
const ID = 'cz-rostejn'
const CENTER = { lat: '49.2519644', lon: '15.4261217', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina Region', es: 'Región de Vysočina', fr: 'Région de Vysočina', it: 'Regione di Vysočina', nl: 'Regio Vysočina' }
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/04_0007-rostejn.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:04_0007-rostejn.jpg',
  author: 'Zuzana Bínová',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}
const T = {
  cs: {
    locale: 'cs_CZ', name: 'Hrad Roštejn',
    title: 'Hrad Roštejn – gotický strážce Javořických vrchů | Europe Explorer',
    description: 'Objevte hrad Roštejn: gotickou sedmibokou věž, renesanční lovecké sídlo Zachariáše z Hradce i lesní krajinu Vysočiny.',
    kicker: 'Gotická věž ukrytá v lesích Javořických vrchů',
    lead: 'Na skalnatém vrchu nad lesy Vysočiny stojí Roštejn, hrad s nezaměnitelnou sedmibokou věží. Středověká pevnost se za Zachariáše z Hradce proměnila v renesanční lovecké sídlo obklopené oborou.',
    support: 'Prozkoumejte hrad Roštejn, jeho polohu i okolní krajinu přímo na mapě Europe Exploreru.',
    cta: 'Prozkoumat hrad na mapě',
    storyTitle: 'Od strážní pevnosti k renesančnímu loveckému sídlu',
    factLabel: 'Věděli jste?',
    fact: 'V roce 1915 zasáhl hradní věž blesk a následný požár hrad vážně poškodil.',
    imageAlt: 'Hrad Roštejn s výraznou věží vystupující nad lesní krajinou',
    back: 'Zpět na Telč',
    story: 'Roštejn vyrostl v první polovině 14. století na skalnatém návrší v Javořických vrších. Páni z Hradce jej budovali jako strážní hrad na okraji svého panství; první písemná zmínka o samotném Roštejně pochází z roku 1353. Jeho jméno, původně Rosenstein, připomíná zlatou pětilistou růži v erbu zakladatelského rodu. Zásadní proměnu přinesla druhá polovina 16. století, kdy Zachariáš z Hradce nechal středověké sídlo přestavět na renesanční lovecký hrádek a v okolních lesích zřídil rozsáhlou oboru. Po změnách majitelů zůstal Roštejn spojen s telčským panstvím. Roku 1915 udeřil do věže blesk a hrad vyhořel. Opravy začaly v roce 1958, veřejnosti se část areálu otevřela roku 1969 a celý interiér v roce 1982. Rekonstrukce z let 2017–2020 obnovila expozice věnované historii, přírodě a myslivosti.'
  },
  de: {
    locale: 'de_DE', name: 'Burg Roštejn',
    title: 'Burg Roštejn – gotischer Wächter im Javořice-Gebirge | Europe Explorer',
    description: 'Entdecken Sie Burg Roštejn mit ihrem siebeneckigen gotischen Turm, dem Renaissance-Jagdschloss Zachariáš’ von Hradec und den Wäldern der Vysočina.',
    kicker: 'Ein gotischer Turm in den Wäldern des Javořice-Gebirges',
    lead: 'Auf einem felsigen Hügel über den Wäldern der Vysočina erhebt sich Roštejn mit seinem unverwechselbaren siebeneckigen Turm. Aus der mittelalterlichen Wehrburg wurde unter Zachariáš von Hradec ein Renaissance-Jagdsitz.',
    support: 'Entdecken Sie Burg Roštejn, ihre Lage und die umliegende Landschaft direkt auf der Europe-Explorer-Karte.',
    cta: 'Burg auf der Karte entdecken',
    storyTitle: 'Von der Wehrburg zum Renaissance-Jagdsitz',
    factLabel: 'Schon gewusst?',
    fact: '1915 schlug ein Blitz in den Burgturm ein und ein anschließendes Feuer beschädigte die Anlage schwer.',
    imageAlt: 'Burg Roštejn mit ihrem markanten Turm über der bewaldeten Landschaft',
    back: 'Zurück nach Telč',
    story: 'Burg Roštejn entstand in der ersten Hälfte des 14. Jahrhunderts auf einem felsigen Hügel im Javořice-Gebirge. Die Herren von Hradec errichteten sie als Wehrburg am Rand ihrer Herrschaft; die erste schriftliche Erwähnung der Burg selbst stammt aus dem Jahr 1353. Der ursprüngliche Name Rosenstein erinnert an die goldene fünfblättrige Rose im Wappen der Gründerfamilie. Eine grundlegende Veränderung brachte die zweite Hälfte des 16. Jahrhunderts: Zachariáš von Hradec ließ die mittelalterliche Anlage zu einem Renaissance-Jagdsitz umbauen und richtete in den umliegenden Wäldern ein großes Wildgehege ein. Später blieb Roštejn mit der Herrschaft Telč verbunden. 1915 schlug ein Blitz in den Turm ein und ein Brand beschädigte die Burg schwer. Die Restaurierung begann 1958; Teile wurden 1969, die Innenräume vollständig 1982 zugänglich. Die Sanierung von 2017 bis 2020 erneuerte die Ausstellungen zu Geschichte, Natur und Jagdwesen.'
  },
  en: {
    locale: 'en_US', name: 'Roštejn Castle',
    title: 'Roštejn Castle – a Gothic stronghold in the Javořice Hills | Europe Explorer',
    description: 'Discover Roštejn Castle, its striking seven-sided Gothic tower, the Renaissance hunting lodge of Zacharias of Hradec and the forests of the Vysočina.',
    kicker: 'A Gothic tower hidden in the forests of the Javořice Hills',
    lead: 'Roštejn stands on a rocky rise above the forests of the Vysočina, recognised by its remarkable seven-sided tower. The medieval stronghold became a Renaissance hunting residence under Zacharias of Hradec.',
    support: 'Explore Roštejn Castle, its setting and the surrounding landscape on the Europe Explorer map.',
    cta: 'Explore the castle on the map',
    storyTitle: 'From frontier stronghold to Renaissance hunting lodge',
    factLabel: 'Did you know?',
    fact: 'In 1915, lightning struck the castle tower and the resulting fire badly damaged the complex.',
    imageAlt: 'Roštejn Castle and its distinctive tower rising above the surrounding woodland',
    back: 'Back to Telč',
    story: 'Roštejn was built in the first half of the fourteenth century on a rocky hill in the Javořice Hills. The Lords of Hradec developed it as a defensive stronghold on the edge of their estate; the first written reference to the castle itself dates from 1353. Its earlier name, Rosenstein, recalls the golden five-petalled rose in the founders’ coat of arms. A major transformation came in the second half of the sixteenth century, when Zacharias of Hradec remodelled the medieval castle as a Renaissance hunting lodge and established an extensive game preserve in the surrounding woods. Roštejn later remained part of the Telč estate. In 1915, lightning struck the tower and a fire severely damaged the castle. Restoration began in 1958; part of the site opened to visitors in 1969 and the interiors in 1982. A major project between 2017 and 2020 renewed the exhibitions devoted to the castle’s history, nature and gamekeeping.'
  },
  es: {
    locale: 'es_ES', name: 'Castillo de Roštejn',
    title: 'Castillo de Roštejn – fortaleza gótica en los montes de Javořice | Europe Explorer',
    description: 'Descubre el castillo de Roštejn, su singular torre gótica heptagonal, la residencia renacentista de caza de Zachariáš de Hradec y los bosques de Vysočina.',
    kicker: 'Una torre gótica escondida en los bosques de Javořice',
    lead: 'Sobre una colina rocosa entre los bosques de Vysočina se alza Roštejn, reconocible por su singular torre de siete lados. La fortaleza medieval se transformó bajo Zachariáš de Hradec en una residencia renacentista de caza.',
    support: 'Explora el castillo de Roštejn, su emplazamiento y el paisaje que lo rodea en el mapa de Europe Explorer.',
    cta: 'Explorar el castillo en el mapa',
    storyTitle: 'De fortaleza defensiva a residencia renacentista de caza',
    factLabel: '¿Sabías que…?',
    fact: 'En 1915 un rayo alcanzó la torre del castillo y el incendio posterior causó graves daños al conjunto.',
    imageAlt: 'El castillo de Roštejn y su característica torre sobre un paisaje boscoso',
    back: 'Volver a Telč',
    story: 'Roštejn se construyó en la primera mitad del siglo XIV sobre una colina rocosa de los montes de Javořice. Los señores de Hradec lo levantaron como fortaleza defensiva en el límite de sus dominios; la primera mención escrita del propio castillo data de 1353. Su antiguo nombre, Rosenstein, recuerda la rosa dorada de cinco pétalos del escudo de sus fundadores. La gran transformación llegó en la segunda mitad del siglo XVI, cuando Zachariáš de Hradec convirtió la fortaleza medieval en una residencia renacentista de caza y creó una extensa reserva de animales en los bosques cercanos. Más tarde, Roštejn siguió vinculado al señorío de Telč. En 1915 un rayo alcanzó la torre y un incendio dañó gravemente el castillo. La restauración comenzó en 1958; una parte abrió al público en 1969 y los interiores en 1982. Entre 2017 y 2020 se renovaron las exposiciones dedicadas a la historia, la naturaleza y la actividad cinegética.'
  },
  fr: {
    locale: 'fr_FR', name: 'Château de Roštejn',
    title: 'Château de Roštejn – forteresse gothique dans les monts de Javořice | Europe Explorer',
    description: 'Découvrez le château de Roštejn, sa tour gothique heptagonale, le pavillon de chasse Renaissance de Zachariáš de Hradec et les forêts de Vysočina.',
    kicker: 'Une tour gothique au cœur des forêts de Javořice',
    lead: 'Sur un éperon rocheux dominant les forêts de Vysočina se dresse Roštejn, reconnaissable à son étonnante tour à sept côtés. La forteresse médiévale devint une résidence de chasse Renaissance sous Zachariáš de Hradec.',
    support: 'Explorez le château de Roštejn, son emplacement et les paysages environnants sur la carte Europe Explorer.',
    cta: 'Explorer le château sur la carte',
    storyTitle: 'D’une forteresse défensive à une résidence de chasse Renaissance',
    factLabel: 'Le saviez-vous ?',
    fact: 'En 1915, la foudre frappa la tour du château et l’incendie qui suivit endommagea gravement l’ensemble.',
    imageAlt: 'Le château de Roštejn et sa tour caractéristique au-dessus des forêts environnantes',
    back: 'Retour à Telč',
    story: 'Roštejn fut construit dans la première moitié du XIVe siècle sur une colline rocheuse des monts de Javořice. Les seigneurs de Hradec l’édifièrent comme forteresse défensive à la limite de leur domaine ; la première mention écrite du château lui-même date de 1353. Son ancien nom, Rosenstein, évoque la rose dorée à cinq pétales des armoiries de la famille fondatrice. Une transformation majeure eut lieu dans la seconde moitié du XVIe siècle, lorsque Zachariáš de Hradec fit remanier la forteresse médiévale en résidence de chasse Renaissance et aménager un vaste parc à gibier dans les forêts voisines. Roštejn resta ensuite lié au domaine de Telč. En 1915, la foudre frappa la tour et un incendie endommagea gravement le château. La restauration commença en 1958 ; une partie ouvrit au public en 1969, puis les intérieurs en 1982. Les travaux de 2017 à 2020 renouvelèrent les expositions consacrées à l’histoire, à la nature et à la chasse.'
  },
  it: {
    locale: 'it_IT', name: 'Castello di Roštejn',
    title: 'Castello di Roštejn – fortezza gotica nei monti di Javořice | Europe Explorer',
    description: 'Scopri il castello di Roštejn, la sua torre gotica eptagonale, la residenza rinascimentale di caccia di Zachariáš di Hradec e i boschi della Vysočina.',
    kicker: 'Una torre gotica nascosta nei boschi dei monti di Javořice',
    lead: 'Su una collina rocciosa tra i boschi della Vysočina sorge Roštejn, riconoscibile per la sua insolita torre a sette lati. Sotto Zachariáš di Hradec la fortezza medievale divenne una residenza rinascimentale di caccia.',
    support: 'Esplora il castello di Roštejn, la sua posizione e il paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora il castello sulla mappa',
    storyTitle: 'Da fortezza difensiva a residenza rinascimentale di caccia',
    factLabel: 'Lo sapevi?',
    fact: 'Nel 1915 un fulmine colpì la torre del castello e il conseguente incendio danneggiò gravemente il complesso.',
    imageAlt: 'Il castello di Roštejn con la sua caratteristica torre sopra i boschi circostanti',
    back: 'Torna a Telč',
    story: 'Roštejn fu costruito nella prima metà del XIV secolo su una collina rocciosa dei monti di Javořice. I signori di Hradec lo svilupparono come fortezza difensiva ai confini dei loro possedimenti; la prima menzione scritta del castello risale al 1353. Il nome originario Rosenstein richiama la rosa dorata a cinque petali nello stemma della famiglia fondatrice. Una trasformazione decisiva avvenne nella seconda metà del XVI secolo, quando Zachariáš di Hradec fece ristrutturare la fortezza medievale come residenza rinascimentale di caccia e istituì una vasta riserva faunistica nei boschi vicini. In seguito Roštejn rimase legato alla signoria di Telč. Nel 1915 un fulmine colpì la torre e un incendio danneggiò gravemente il castello. I restauri iniziarono nel 1958; una parte aprì al pubblico nel 1969 e gli interni nel 1982. Tra il 2017 e il 2020 furono rinnovate le esposizioni dedicate alla storia, alla natura e alla gestione della fauna.'
  },
  nl: {
    locale: 'nl_NL', name: 'Kasteel Roštejn',
    title: 'Kasteel Roštejn – gotische burcht in het Javořicegebergte | Europe Explorer',
    description: 'Ontdek kasteel Roštejn met zijn markante zevenhoekige gotische toren, het renaissancejachtslot van Zachariáš van Hradec en de bossen van Vysočina.',
    kicker: 'Een gotische toren verscholen in de bossen van het Javořicegebergte',
    lead: 'Op een rotsachtige heuvel boven de bossen van Vysočina staat Roštejn, herkenbaar aan zijn bijzondere zevenhoekige toren. Onder Zachariáš van Hradec veranderde de middeleeuwse burcht in een renaissancejachtslot.',
    support: 'Verken kasteel Roštejn, de ligging en het omliggende landschap op de kaart van Europe Explorer.',
    cta: 'Ontdek het kasteel op de kaart',
    storyTitle: 'Van verdedigingsburcht tot renaissancejachtslot',
    factLabel: 'Wist je dat?',
    fact: 'In 1915 sloeg de bliksem in de kasteeltoren en beschadigde een daaropvolgende brand het complex zwaar.',
    imageAlt: 'Kasteel Roštejn met zijn karakteristieke toren boven de omliggende bossen',
    back: 'Terug naar Telč',
    story: 'Roštejn werd in de eerste helft van de veertiende eeuw gebouwd op een rotsachtige heuvel in het Javořicegebergte. De heren van Hradec ontwikkelden het als verdedigingsburcht aan de rand van hun landgoed; de eerste schriftelijke vermelding van het kasteel zelf dateert uit 1353. De vroegere naam Rosenstein verwijst naar de gouden vijfbladige roos in het familiewapen van de stichters. In de tweede helft van de zestiende eeuw volgde een grote verandering: Zachariáš van Hradec liet de middeleeuwse burcht verbouwen tot een renaissancejachtslot en richtte in de omliggende bossen een uitgestrekt wildpark in. Later bleef Roštejn verbonden met het landgoed Telč. In 1915 sloeg de bliksem in de toren en veroorzaakte een brand grote schade. De restauratie begon in 1958; een deel ging in 1969 open en de interieurs in 1982. Tussen 2017 en 2020 werden de tentoonstellingen over geschiedenis, natuur en jacht vernieuwd.'
  }
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Hrad Roštejn', 'Roštejn Castle', 'Burg Roštejn'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, address: { '@type': 'PostalAddress', addressLocality: 'Doupě', addressRegion: REGION[lang], addressCountry: 'CZ' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/vysocina' },
      { '@type': 'ListItem', position: 3, name: 'Telč', item: SITE + '/' + lang + '/places/czechia/telc' },
      { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
    ] }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/czechia">${esc(COUNTRY[lang].toUpperCase())}</a><span aria-hidden="true">/</span><a href="/${lang}/places/czechia/vysocina">${esc(REGION[lang])}</a><span aria-hidden="true">/</span><a href="/${lang}/places/czechia/telc">Telč</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span></div></div><div class="hero-grid">
<div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="1280" height="864" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/telc">${esc(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
