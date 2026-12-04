import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/opava'
const CENTER = { lat: '49.93886', lon: '17.90264', zoom: '17' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Slezsk%C3%A9_divadlo_a_radnice_Hl%C3%A1ska%2C_Opava_-_panoramio.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Slezské_divadlo_a_radnice_Hláska,_Opava_-_panoramio.jpg',
  author: 'Vladimír Jadrný',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Opava – historické srdce českého Slezska a město Hlásky | Europe Explorer",
    "description": "Objevte Opavu: někdejší hlavní město rakouského Slezska, radniční věž Hlásku, gotickou konkatedrálu i Slezské zemské muzeum.",
    "kicker": "Město, kde se psaly dějiny českého Slezska",
    "lead": "Opava spojuje elegantní historické centrum, gotické věže a klidné městské parky. Někdejší hlavní město rakouského Slezska dodnes připomíná svou významnou roli v dějinách regionu.",
    "support": "Další zajímavosti z Opavy i okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat Opavu na mapě",
    "storyTitle": "Bývalá slezská metropole s příběhem Evropy",
    "story": "Opava se rozvíjela na obchodní cestě podél řeky, která spojovala Moravu s polským Slezskem. První písemná zmínka pochází z roku 1195 a listina z roku 1224 potvrzuje její městská práva. Ve 14. století se stala centrem Opavského knížectví; po rozdělení Slezska roku 1742 získala ještě významnější roli jako hlavní město rakouského Slezska. Její postavení připomíná také Opavský kongres roku 1820, kdy se zde sešli panovníci a diplomaté Svaté aliance. Město si uchovalo výrazné historické jádro s radniční věží Hláskou, gotickou konkatedrálou a měšťanskými domy. Slezské zemské muzeum, založené roku 1814, patří k nejstarším muzeím ve střední Evropě. Konec druhé světové války přinesl Opavě těžké škody, ale její parky, náměstí a kulturní instituce znovu vytvořily živé městské centrum.",
    "factLabel": "Věděli jste?",
    "fact": "Slezské zemské muzeum bylo založeno 1. května 1814 a je nejstarším muzeem na území dnešního Česka.",
    "imageAlt": "Radnice Hláska a budova Slezského divadla na Horním náměstí v Opavě",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Opava – historische Hauptstadt Österreichisch-Schlesiens | Europe Explorer",
    "description": "Entdecken Sie Opava (Troppau): den Rathausturm Hláska, die gotische Konkathedrale und das 1814 gegründete Schlesische Landesmuseum.",
    "kicker": "Eine Stadt, in der die Geschichte Schlesiens sichtbar bleibt",
    "lead": "Opava verbindet eine elegante Altstadt mit gotischen Türmen und grünen Parks. Als einstige Hauptstadt von Österreichisch-Schlesien spielte die Stadt eine wichtige Rolle in der Geschichte Mitteleuropas.",
    "support": "Weitere Sehenswürdigkeiten in Opava und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Opava auf der Karte entdecken",
    "storyTitle": "Eine schlesische Metropole mit europäischer Geschichte",
    "story": "Opava entstand an einer Handelsstraße, die Mähren mit dem polnischen Schlesien verband. Erstmals erwähnt wurde die Stadt 1195; eine Urkunde von 1224 bestätigt ihre Stadtrechte. Im 14. Jahrhundert wurde sie Zentrum des Herzogtums Troppau. Nach der Teilung Schlesiens 1742 wurde sie Hauptstadt von Österreichisch-Schlesien. Daran erinnert der Kongress von Troppau 1820, bei dem sich Herrscher und Diplomaten der Heiligen Allianz trafen. Die historische Mitte prägen das Rathaus mit dem Turm Hláska, die gotische Konkathedrale und Bürgerhäuser. Das 1814 gegründete Schlesische Landesmuseum zählt zu den ältesten Museen Mitteleuropas. Die Kämpfe am Ende des Zweiten Weltkriegs richteten schwere Schäden an; Plätze, Parks und Kulturinstitutionen prägen heute wieder ein lebendiges Zentrum.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schlesische Landesmuseum wurde 1814 gegründet und gilt als das älteste Museum auf dem Gebiet des heutigen Tschechiens.",
    "imageAlt": "Das Rathaus mit dem Turm Hláska und das Schlesische Theater am Oberring in Opava",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Opava – the historic heart of Czech Silesia | Europe Explorer",
    "description": "Explore Opava, once the capital of Austrian Silesia, with its Hláska town hall tower, Gothic co-cathedral and historic Silesian Museum.",
    "kicker": "A city where the story of Silesia comes into view",
    "lead": "Opava brings together an elegant historic centre, Gothic towers and leafy parks. Once the capital of Austrian Silesia, it still carries the traces of a much wider Central European story.",
    "support": "We are gradually adding more places in Opava and its surroundings to the Europe Explorer map.",
    "cta": "Explore Opava on the map",
    "storyTitle": "A former Silesian capital with a European story",
    "story": "Opava grew along a trading route linking Moravia with Polish Silesia. It was first mentioned in 1195, and a charter from 1224 confirms its town rights. In the fourteenth century it became the centre of the Duchy of Opava; after Silesia was divided in 1742, it became the capital of Austrian Silesia. Its political role was highlighted in 1820, when rulers and diplomats of the Holy Alliance met here at the Congress of Troppau. The historic centre is shaped by the town hall tower known as Hláska, the Gothic Co-Cathedral and old burgher houses. Founded in 1814, the Silesian Museum is among Central Europe’s oldest museums. Fighting at the end of the Second World War caused severe damage, but Opava’s squares, parks and cultural institutions have helped restore a lively city centre.",
    "factLabel": "Did you know?",
    "fact": "Founded on 1 May 1814, the Silesian Museum is the oldest museum in the Czech Republic.",
    "imageAlt": "Opava town hall tower Hláska and the Silesian Theatre on the historic main square",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Opava – el corazón histórico de la Silesia checa | Europe Explorer",
    "description": "Descubre Opava, antigua capital de la Silesia austríaca, con la torre Hláska, la concatedral gótica y el Museo de Silesia.",
    "kicker": "Una ciudad donde la historia de Silesia sigue presente",
    "lead": "Opava reúne un elegante centro histórico, torres góticas y parques tranquilos. Antigua capital de la Silesia austríaca, conserva las huellas de una historia que va mucho más allá de sus calles.",
    "support": "Estamos incorporando poco a poco más lugares de Opava y sus alrededores al mapa de Europe Explorer.",
    "cta": "Explorar Opava en el mapa",
    "storyTitle": "Una antigua capital silesiana con historia europea",
    "story": "Opava creció junto a una ruta comercial que unía Moravia con la Silesia polaca. La primera mención escrita data de 1195 y un documento de 1224 confirma sus derechos urbanos. En el siglo XIV fue centro del Ducado de Opava; tras la división de Silesia en 1742, se convirtió en capital de la Silesia austríaca. En 1820 acogió el Congreso de Troppau, donde se reunieron gobernantes y diplomáticos de la Santa Alianza. El centro histórico conserva la torre del ayuntamiento Hláska, la concatedral gótica y antiguas casas burguesas. Fundado en 1814, el Museo de Silesia es uno de los más antiguos de Europa Central. Los combates del final de la Segunda Guerra Mundial causaron graves daños, pero sus plazas, parques e instituciones culturales recuperaron la vida urbana.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo de Silesia se fundó el 1 de mayo de 1814 y es el museo más antiguo de la actual República Checa.",
    "imageAlt": "La torre Hláska del ayuntamiento y el Teatro de Silesia en la plaza histórica de Opava",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Opava – le cœur historique de la Silésie tchèque | Europe Explorer",
    "description": "Découvrez Opava, ancienne capitale de la Silésie autrichienne, sa tour Hláska, sa cocathédrale gothique et son musée silésien.",
    "kicker": "Une ville où l’histoire de la Silésie prend forme",
    "lead": "Opava associe un centre historique élégant, des tours gothiques et de beaux parcs. Ancienne capitale de la Silésie autrichienne, elle conserve les traces d’un passé européen singulier.",
    "support": "Nous ajoutons progressivement d’autres lieux d’Opava et de ses environs à la carte Europe Explorer.",
    "cta": "Explorer Opava sur la carte",
    "storyTitle": "Une ancienne capitale silésienne au destin européen",
    "story": "Opava s’est développée sur une route commerciale reliant la Moravie à la Silésie polonaise. La ville est mentionnée pour la première fois en 1195 et une charte de 1224 confirme ses privilèges urbains. Au XIVe siècle, elle devient le centre du duché d’Opava. Après le partage de la Silésie en 1742, elle devient capitale de la Silésie autrichienne. En 1820, le congrès de Troppau y réunit les souverains et diplomates de la Sainte-Alliance. Le centre historique conserve la tour de l’hôtel de ville appelée Hláska, la cocathédrale gothique. Fondé en 1814, le musée silésien compte parmi les plus anciens d’Europe centrale. Les combats de 1945 ont lourdement endommagé la ville, mais ses places, ses parcs et ses institutions culturelles ont retrouvé une place importante dans la vie d’Opava.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondé le 1er mai 1814, le musée silésien est le plus ancien musée du territoire de l’actuelle République tchèque.",
    "imageAlt": "La tour Hláska de l’hôtel de ville et le théâtre silésien sur la place historique d’Opava",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Opava – il cuore storico della Slesia ceca | Europe Explorer",
    "description": "Scopri Opava, antica capitale della Slesia austriaca, con la torre Hláska, la concattedrale gotica e il Museo della Slesia.",
    "kicker": "Una città in cui la storia della Slesia è ancora visibile",
    "lead": "Opava unisce un elegante centro storico, torri gotiche e parchi alberati. Fu capitale della Slesia austriaca e conserva ancora le tracce del suo ruolo nella storia dell’Europa centrale.",
    "support": "Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi di Opava e dei suoi dintorni.",
    "cta": "Esplora Opava sulla mappa",
    "storyTitle": "Un’antica capitale slesiana dalla storia europea",
    "story": "Opava si sviluppò lungo una via commerciale che collegava la Moravia alla Slesia polacca. La prima menzione scritta risale al 1195; un documento del 1224 conferma i suoi diritti cittadini. Nel XIV secolo divenne il centro del Ducato di Opava. Dopo la divisione della Slesia nel 1742, fu capitale della Slesia austriaca. Nel 1820 ospitò il Congresso di Troppau, con sovrani e diplomatici della Santa Alleanza. Il centro storico conserva la torre municipale Hláska, la concattedrale gotica e antiche case mercantili. Fondato nel 1814, il Museo della Slesia è tra i più antichi dell’Europa centrale. I combattimenti del 1945 causarono gravi danni, ma piazze, parchi e istituzioni culturali hanno restituito vitalità alla città.",
    "factLabel": "Lo sapevi?",
    "fact": "Fondato il 1º maggio 1814, il Museo della Slesia è il più antico museo dell’attuale Repubblica Ceca.",
    "imageAlt": "La torre municipale Hláska e il Teatro della Slesia nella piazza storica di Opava",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Opava – het historische hart van Tsjechisch Silezië | Europe Explorer",
    "description": "Ontdek Opava, ooit de hoofdstad van Oostenrijks Silezië, met de toren Hláska, de gotische co-kathedraal en het Silezische Museum.",
    "kicker": "Een stad waar de geschiedenis van Silezië zichtbaar blijft",
    "lead": "Opava combineert een elegant historisch centrum met gotische torens en groene parken. Als voormalige hoofdstad van Oostenrijks Silezië draagt de stad nog altijd een bijzonder Midden-Europees verleden met zich mee.",
    "support": "We voegen geleidelijk meer plekken in Opava en omgeving toe aan de kaart van Europe Explorer.",
    "cta": "Ontdek Opava op de kaart",
    "storyTitle": "Een voormalige Silezische hoofdstad met een Europees verhaal",
    "story": "Opava groeide langs een handelsroute die Moravië met het Poolse Silezië verbond. De eerste schriftelijke vermelding dateert uit 1195; een oorkonde uit 1224 bevestigt de stadsrechten. In de veertiende eeuw werd Opava het centrum van het hertogdom Opava. Na de verdeling van Silezië in 1742 werd de stad hoofdstad van Oostenrijks Silezië. In 1820 kwamen vorsten en diplomaten van de Heilige Alliantie hier bijeen voor het Congres van Troppau. Het historische centrum wordt gekenmerkt door het stadhuis met de toren Hláska, de gotische co-kathedraal en oude koopmanshuizen. Het Silezische Museum, opgericht in 1814, behoort tot de oudste musea van Centraal-Europa. De gevechten van 1945 richtten grote schade aan, maar pleinen, parken en culturele instellingen brachten het stadsleven terug.",
    "factLabel": "Wist je dat?",
    "fact": "Het Silezische Museum werd op 1 mei 1814 opgericht en is het oudste museum in het huidige Tsjechië.",
    "imageAlt": "Het stadhuis met de toren Hláska en het Silezische Theater aan het historische plein van Opava",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Opava</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Opava',
      alternateName: ['Troppau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.93886, longitude: 17.90264 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Opava', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-opava')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Opava</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1011" height="768" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
