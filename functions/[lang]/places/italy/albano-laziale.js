import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/albano-laziale'
const CENTER = { lat: '41.73105', lon: '12.65813', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Itálie', de: 'Italien', en: 'Italy', es: 'Italia', fr: 'Italie', it: 'Italia', nl: 'Italië' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Albano_Laziale_-_Porta_Pretoria.jpg/1280px-Albano_Laziale_-_Porta_Pretoria.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Albano_Laziale_-_Porta_Pretoria.jpg',
  author: 'Deblu68',
  license: 'Public domain',
  licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/'
}

const LANGS = {
  cs: {
    locale: 'cs_IT', title: 'Albano Laziale – římské Castra Albana a památky legie | Europe Explorer',
    description: 'Objevte Albano Laziale: římský tábor Castra Albana, Cisternoni, Porta Pretoria, amfiteátr a lázně Cellomaio.',
    kicker: 'Město, v jehož ulicích dodnes žije římská legie',
    lead: 'Na svazích Albanských vrchů vzniklo město, jehož podobu dodnes utváří někdejší římský vojenský tábor. Albano Laziale uchovává monumentální bránu, obří podzemní nádrž, amfiteátr i další stopy života šesti tisíc legionářů.',
    support: 'Na mapě Europe Exploreru můžete pokračovat v objevování historického centra, římských památek i okolí Albanských vrchů.',
    cta: 'Prozkoumat na mapě', storyTitle: 'Castra Albana – město vybudované pro římskou legii',
    story: "Albano Laziale vyrostlo tam, kde se římské dějiny setkávají s vulkanickou krajinou Albanských vrchů. Kolem roku 202 n. l. zde císař Septimius Severus zřídil tábor Castra Albana pro šest tisíc mužů II. parthské legie. Jeho pravoúhlý půdorys dodnes ovlivňuje podobu ulic; zachovaly se části opevnění i monumentální Porta Pretoria, hlavní vstup do tábora. Nejpozoruhodnější památkou jsou Cisternoni: podzemní nádrž s pěti klenutými loděmi a kapacitou kolem deseti tisíc metrů krychlových. Některé římské vodovodní kanály, které ji zásobovaly, slouží dodnes. Nedaleko stojí amfiteátr z 3. století a lázně Cellomaio. Starší vrstvu připomíná kruhový kostel Santa Maria della Rotonda, postavený nad římským nymfeem. Albano není jen městem u jezera: jeho centrum dodnes vypráví příběh římské legie.",
    factLabel: 'Věděli jste?', fact: 'Cisternoni dokážou pojmout přibližně 10 000 m³ vody. Jejich římské přívodní kanály jsou zčásti funkční dodnes.',
    imageAlt: 'Mohutné antické zdivo římské brány Porta Pretoria v Albano Laziale',
    photoCredit: 'Foto: Deblu68 · uvolněno do public domain', back: 'Zpět na Itálii'
  },
  de: {
    locale: 'de_IT', title: 'Albano Laziale – Castra Albana und das Erbe der römischen Legion | Europe Explorer',
    description: 'Entdecken Sie Albano Laziale mit Castra Albana, der Zisterne Cisternoni, der Porta Pretoria, dem Amphitheater und den Thermen von Cellomaio.',
    kicker: 'Eine Stadt, deren Straßen noch immer von einer römischen Legion erzählen',
    lead: 'An den Hängen der Albaner Berge entstand eine Stadt, deren Grundriss bis heute von einem römischen Militärlager geprägt ist. Albano Laziale bewahrt ein monumentales Lagertor, einen gewaltigen unterirdischen Wasserspeicher, ein Amphitheater und weitere Spuren des Lebens von sechstausend Legionären.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, römische Denkmäler und die Umgebung der Albaner Berge.',
    cta: 'Auf der Karte entdecken', storyTitle: 'Castra Albana – eine Stadt für die römische Legion',
    story: "Albano Laziale liegt dort, wo römische Militärgeschichte auf die Vulkanlandschaft der Albaner Berge trifft. Um 202 n. Chr. ließ Kaiser Septimius Severus Castra Albana für rund sechstausend Soldaten der Legio II Parthica errichten. Der rechteckige Grundriss prägt bis heute die Straßen; erhalten blieben Mauerreste und die Porta Pretoria, das Haupttor des Lagers. Die unterirdische Zisterne Cisternoni besteht aus fünf gewölbten Hallen und fasste etwa zehntausend Kubikmeter Wasser. Einige römische Leitungen werden noch heute genutzt. In der Nähe liegen das Amphitheater aus dem 3. Jahrhundert und die Thermen von Cellomaio. Santa Maria della Rotonda, eine Rundkirche über einem römischen Nymphäum, zeigt eine weitere Schicht der Antike. Albano bewahrt so den Grundriss einer römischen Legionsstadt.",
    factLabel: 'Schon gewusst?', fact: 'Die Cisternoni konnten etwa 10.000 Kubikmeter Wasser speichern. Teile der römischen Zuleitungen sind bis heute in Betrieb.',
    imageAlt: 'Massives antikes Mauerwerk des römischen Tores Porta Pretoria in Albano Laziale',
    photoCredit: 'Foto: Deblu68 · gemeinfrei veröffentlicht', back: 'Zurück zu Italien'
  },
  en: {
    locale: 'en_IT', title: 'Albano Laziale – the Roman camp of Castra Albana | Europe Explorer',
    description: 'Explore Albano Laziale, home to Castra Albana, the Cisternoni reservoir, Porta Pretoria, a Roman amphitheatre and the Baths of Cellomaio.',
    kicker: 'A town whose streets still reveal the presence of a Roman legion',
    lead: 'On the slopes of the Alban Hills grew a town shaped by a Roman military camp. Albano Laziale preserves a monumental gate, a vast underground reservoir, an amphitheatre and other traces of daily life among six thousand legionaries.',
    support: 'Continue exploring the historic centre, Roman remains and the Alban Hills around Albano on the Europe Explorer map.',
    cta: 'Explore on the map', storyTitle: 'Castra Albana – a town built for a Roman legion',
    story: "Albano Laziale grew where Roman military history meets the volcanic Alban Hills. Around AD 202, Emperor Septimius Severus established Castra Albana for six thousand soldiers of the Second Parthian Legion. Its rectangular plan still shapes the streets; sections of the defences and the Porta Pretoria, the camp’s main gate, survive. The Cisternoni is an underground reservoir with five vaulted aisles and a capacity of about 10,000 cubic metres. Some Roman channels remain in use. Nearby stand the third-century amphitheatre and the Baths of Cellomaio. Santa Maria della Rotonda, a circular church built over a Roman nymphaeum, preserves another layer of antiquity. Albano is more than a town beside a volcanic lake: its centre still reveals the footprint of a Roman legionary settlement.",
    factLabel: 'Did you know?', fact: 'The Cisternoni could hold around 10,000 cubic metres of water. Parts of the Roman channels supplying it are still in use.',
    imageAlt: 'Massive ancient stonework of the Roman Porta Pretoria gate in Albano Laziale',
    photoCredit: 'Photo: Deblu68 · released into the public domain', back: 'Back to Italy'
  },
  es: {
    locale: 'es_IT', title: 'Albano Laziale – el campamento romano de Castra Albana | Europe Explorer',
    description: 'Descubre Albano Laziale: Castra Albana, la cisterna Cisternoni, Porta Pretoria, el anfiteatro y las termas de Cellomaio.',
    kicker: 'Una ciudad cuyas calles aún conservan la huella de una legión romana',
    lead: 'En las laderas de los Montes Albanos creció una ciudad marcada por un antiguo campamento militar romano. Albano Laziale conserva una puerta monumental, una enorme cisterna subterránea, un anfiteatro y otros vestigios de la vida de seis mil legionarios.',
    support: 'Sigue descubriendo el centro histórico, los restos romanos y los alrededores de los Montes Albanos en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa', storyTitle: 'Castra Albana: una ciudad para la legión romana',
    story: "Albano Laziale creció donde la historia militar de Roma se encuentra con el paisaje de los Montes Albanos. Hacia el año 202 d. C., el emperador Septimio Severo estableció Castra Albana para seis mil soldados de la Legio II Parthica. Su trazado rectangular aún condiciona las calles; sobreviven restos de murallas y la Porta Pretoria, entrada del campamento. Los Cisternoni forman una cisterna subterránea de cinco naves abovedadas, con capacidad para diez mil metros cúbicos. Algunas conducciones romanas siguen en uso. Cerca se encuentran el anfiteatro del siglo III y las termas de Cellomaio. Santa Maria della Rotonda, iglesia circular sobre un ninfeo romano, conserva otra huella antigua. Albano es más que una localidad junto al lago: su centro mantiene la huella de una ciudad legionaria.",
    factLabel: '¿Sabías que…?', fact: 'Los Cisternoni podían almacenar unos 10.000 metros cúbicos de agua. Parte de los conductos romanos que los abastecían sigue en uso.',
    imageAlt: 'Sólida estructura de piedra antigua de la puerta romana Porta Pretoria en Albano Laziale',
    photoCredit: 'Foto: Deblu68 · liberada al dominio público', back: 'Volver a Italia'
  },
  fr: {
    locale: 'fr_IT', title: 'Albano Laziale – le camp romain des Castra Albana | Europe Explorer',
    description: 'Découvrez Albano Laziale et les Castra Albana, la citerne des Cisternoni, la Porta Pretoria, l’amphithéâtre et les thermes de Cellomaio.',
    kicker: 'Une ville dont les rues portent encore la trace d’une légion romaine',
    lead: 'Sur les pentes des monts Albains s’est développée une ville façonnée par un ancien camp militaire romain. Albano Laziale conserve une porte monumentale, une immense citerne souterraine, un amphithéâtre et d’autres traces de la vie de six mille légionnaires.',
    support: 'Poursuivez la découverte du centre historique, des vestiges romains et des monts Albains sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte', storyTitle: 'Castra Albana – une ville née autour d’une légion romaine',
    story: "Albano Laziale s’est développée là où l’histoire militaire de Rome rencontre le paysage volcanique des monts Albains. Vers 202 apr. J.-C., l’empereur Septime Sévère y établit les Castra Albana pour six mille soldats de la IIe légion Parthique. Leur plan rectangulaire marque encore les rues ; des fragments des fortifications et la Porta Pretoria, entrée du camp, subsistent. Le Cisternoni est une réserve souterraine à cinq nefs voûtées pouvant contenir près de dix mille mètres cubes d’eau. Certaines conduites romaines fonctionnent encore. À proximité se trouvent l’amphithéâtre du IIIe siècle et les thermes de Cellomaio. Santa Maria della Rotonda, église circulaire bâtie sur un nymphée romain, témoigne d’une autre époque. Albano garde l’empreinte d’un camp légionnaire au centre-ville.",
    factLabel: 'Le saviez-vous ?', fact: 'Les Cisternoni pouvaient contenir environ 10 000 mètres cubes d’eau. Certaines conduites romaines qui les alimentaient fonctionnent encore.',
    imageAlt: 'Maçonnerie antique massive de la porte romaine Porta Pretoria à Albano Laziale',
    photoCredit: 'Photo : Deblu68 · œuvre placée dans le domaine public', back: 'Retour à l’Italie'
  },
  it: {
    locale: 'it_IT', title: 'Albano Laziale – i Castra Albana e la memoria della legione romana | Europe Explorer',
    description: 'Scopri Albano Laziale: i Castra Albana, i Cisternoni, la Porta Pretoria, l’anfiteatro romano e le terme di Cellomaio.',
    kicker: 'Una città le cui strade raccontano ancora una legione romana',
    lead: 'Sui pendii dei Colli Albani è cresciuta una città segnata da un antico accampamento militare romano. Albano Laziale conserva una porta monumentale, un’enorme cisterna sotterranea, un anfiteatro e altre tracce della vita di seimila legionari.',
    support: 'Continua a esplorare il centro storico, le testimonianze romane e i dintorni dei Colli Albani sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa', storyTitle: 'Castra Albana – una città nata attorno alla legione romana',
    story: "Albano Laziale è cresciuta dove la storia militare di Roma incontra il paesaggio vulcanico dei Colli Albani. Intorno al 202 d.C. Settimio Severo vi fondò i Castra Albana per circa seimila soldati della Legio II Parthica. La pianta rettangolare segna ancora alcune strade; restano tratti delle mura e la monumentale Porta Pretoria, ingresso dell’accampamento. Il Cisternone è una riserva sotterranea con cinque navate voltate e una capacità di circa diecimila metri cubi d’acqua. Alcune condotte romane sono ancora in uso. Vicino si trovano l’anfiteatro del III secolo e le terme di Cellomaio. Santa Maria della Rotonda, chiesa circolare sopra un ninfeo romano, conserva un’altra traccia antica. Albano non è soltanto una cittadina sul lago: il centro rivela la struttura di una città legionaria.",
    factLabel: 'Lo sapevi?', fact: 'I Cisternoni potevano contenere circa 10.000 metri cubi d’acqua. Alcune delle condotte romane che li alimentavano sono ancora in uso.',
    imageAlt: 'La massiccia muratura antica della porta romana Porta Pretoria ad Albano Laziale',
    photoCredit: 'Foto: Deblu68 · opera rilasciata nel pubblico dominio', back: 'Torna all’Italia'
  },
  nl: {
    locale: 'nl_IT', title: 'Albano Laziale – het Romeinse legerkamp Castra Albana | Europe Explorer',
    description: 'Ontdek Albano Laziale met Castra Albana, de Cisternoni, Porta Pretoria, het Romeinse amfitheater en de thermen van Cellomaio.',
    kicker: 'Een stad waarvan de straten nog altijd een Romeins legioen verraden',
    lead: 'Op de hellingen van de Albanese Heuvels groeide een stad die werd gevormd door een Romeins legerkamp. Albano Laziale bewaart een monumentale poort, een enorm ondergronds waterreservoir, een amfitheater en andere sporen van het leven van zesduizend legionairs.',
    support: 'Ontdek het historische centrum, Romeinse overblijfselen en de omgeving van de Albanese Heuvels verder op de kaart van Europe Explorer.',
    cta: 'Ontdek op de kaart', storyTitle: 'Castra Albana – een stad gebouwd voor een Romeins legioen',
    story: "Albano Laziale groeide waar de militaire geschiedenis van Rome samenkomt met het vulkanische landschap van de Albanese Heuvels. Rond 202 n.Chr. stichtte keizer Septimius Severus Castra Albana voor zesduizend soldaten van het Tweede Parthische Legioen. De rechthoekige plattegrond bepaalt de straten; resten van de verdedigingsmuur en de Porta Pretoria, de hoofdingang, zijn bewaard gebleven. De Cisternoni is een ondergrondse watervoorraad met vijf gewelfde beuken en ruimte voor tienduizend kubieke meter water. Sommige Romeinse leidingen zijn nog in gebruik. In de buurt liggen het amfitheater uit de derde eeuw en de thermen van Cellomaio. Santa Maria della Rotonda, een ronde kerk boven een Romeins nymphaeum, bewaart een oudere geschiedenislaag. Albano toont de structuur van een Romeinse legerstad.",
    factLabel: 'Wist je dat?', fact: 'De Cisternoni konden ongeveer 10.000 kubieke meter water opslaan. Sommige Romeinse toevoerleidingen zijn nog steeds in gebruik.',
    imageAlt: 'Massief antiek metselwerk van de Romeinse Porta Pretoria in Albano Laziale',
    photoCredit: 'Foto: Deblu68 · vrijgegeven in het publieke domein', back: 'Terug naar Italië'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discovery = await destinationDiscoveryHtml(lang, 'it-albano-laziale')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Albano Laziale', alternateName: ['Albano', 'Albanum'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Lazio' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/italy' },
      { '@type': 'ListItem', position: 2, name: 'Albano Laziale', item: canonical }
    ] }
  ]
  const styles = [
    '*{box-sizing:border-box}html{background:#101c2b}body{margin:0;background:#101c2b;color:#e9edf0;font-family:Inter,Arial,sans-serif}.shell{min-height:100vh}.topbar{padding:18px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;gap:18px;border-bottom:1px solid #293b4c}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:700 12px Manrope,sans-serif;letter-spacing:1.5px}.mark{color:#f2a65a;font-size:23px}.brand-light{color:#81919d;font-weight:400}.languages{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:"";width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}'
  ].join('')
  const html = [
    '<!doctype html><html lang="' + lang + '"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style></head><body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/' + lang + '/places/italy"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero" aria-labelledby="page-title"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Albano Laziale</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1 id="page-title">Albano Laziale</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1280" height="1124" loading="eager" fetchpriority="high"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" rel="license noopener" target="_blank">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" rel="license noopener" target="_blank">' + escapeHtml(PHOTO.license) + '</a> · ' + escapeHtml(PHOTO.author) + '</figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</aside></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/italy">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
