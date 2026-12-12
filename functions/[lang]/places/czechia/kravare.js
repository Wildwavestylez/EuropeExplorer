import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kravare'
const CENTER = { lat: '49.9325', lon: '18.004166667', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Krava%C5%99e%2C_z%C3%A1mek%2C_n%C3%A1dvo%C5%99%C3%AD_%281%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Krava%C5%99e,_z%C3%A1mek,_n%C3%A1dvo%C5%99%C3%AD_(1).jpg',
  author: 'Palickap',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
cs:{locale:'cs_CZ',title:'Kravaře – barokní zámek a příběh Hlučínska | Europe Explorer',description:'Poznejte Kravaře v českém Slezsku: barokní zámek Eichendorffů, kostel sv. Bartoloměje a dějiny Hlučínska.',kicker:'Barokní elegance v krajině Hlučínska',lead:'Kravaře spojují výjimečný barokní zámek, výraznou siluetu kostela sv. Bartoloměje a svébytný příběh Hlučínska, jehož hranice po staletí měnily podobu zdejšího života.',support:'Na mapě Europe Exploreru můžete prozkoumat Kravaře, jejich památky i další místa Opavského Slezska.',cta:'Prozkoumat Kravaře na mapě',storyTitle:'Město, jehož dějiny překračovaly hranice',story:'První písemná zmínka o Kravařích pochází z roku 1224. S místem je spojen rod Benešoviců, známý jako páni z Kravař; jeho erb se zavinutou střelou se stal základem městského znaku. Na místě staršího panského sídla nechal Jan Rudolf Eichendorff v letech 1721–1728 vybudovat reprezentativní vrcholně barokní zámek v duchu vídeňské architektury. Jeho podobu poznamenal požár roku 1937, po němž následovala náročná obnova; zámecká kaple sv. Michaela jako jediná unikla nejhorším škodám. Kravaře leží v Hlučínsku, oblasti, jejíž osudy výrazně změnilo připojení k Prusku roku 1742 a návrat k Československu v roce 1920. Dnešní město tvoří také Kouty a Dvořisko, jejichž vlastní minulost připomíná, jak pestré jsou dějiny tohoto slezského kraje.',factLabel:'Věděli jste?',fact:'Zámecká kaple sv. Michaela přečkala požár roku 1937 jako jediná část interiéru bez zásadního poškození.',imageAlt:'Arkádové nádvoří barokního zámku Kravaře',back:'Zpět na Europe Explorer'},
de:{locale:'de_DE',title:'Kravaře – Barockschloss und Geschichte des Hultschiner Ländchens | Europe Explorer',description:'Entdecken Sie Kravaře in Tschechisch-Schlesien: das Barockschloss der Eichendorffs, die St.-Bartholomäus-Kirche und die Geschichte des Hultschiner Ländchens.',kicker:'Barocke Eleganz im Hultschiner Ländchen',lead:'Kravaře verbindet ein außergewöhnliches Barockschloss, die markante Silhouette der St.-Bartholomäus-Kirche und die besondere Geschichte einer Grenzregion zwischen Schlesien und Mähren.',support:'Entdecken Sie Kravaře, seine Sehenswürdigkeiten und weitere Orte im Oppaland auf der Europe-Explorer-Karte.',cta:'Kravaře auf der Karte entdecken',storyTitle:'Eine Stadt zwischen wechselnden Grenzen',story:'Die erste schriftliche Erwähnung von Kravaře stammt aus dem Jahr 1224. Eng mit dem Ort verbunden ist das Geschlecht der Benešovice, bekannt als Herren von Kravaře; sein Wappen mit dem eingerollten Pfeil wurde zum Vorbild des Stadtzeichens. Zwischen 1721 und 1728 ließ Jan Rudolf Eichendorff anstelle des älteren Herrensitzes ein repräsentatives Hochbarockschloss errichten, geprägt von Wiener Vorbildern. Ein Brand im Jahr 1937 zerstörte große Teile des Inneren; die Schlosskapelle des heiligen Michael blieb als einziger Raum weitgehend verschont. Kravaře liegt im Hultschiner Ländchen, dessen Geschichte sich nach 1742 unter preußischer Herrschaft und nach dem Anschluss an die Tschechoslowakei 1920 erneut veränderte. Zur heutigen Stadt gehören auch Kouty und Dvořisko. Ihre Geschichten zeigen die vielfältigen kulturellen und historischen Schichten dieser schlesischen Landschaft.',factLabel:'Schon gewusst?',fact:'Die Schlosskapelle des heiligen Michael blieb beim Brand von 1937 als einziger Innenraum weitgehend unbeschädigt.',imageAlt:'Arkadenhof des Barockschlosses Kravaře',back:'Zurück zu Europe Explorer'},
en:{locale:'en_US',title:'Kravaře – a Baroque château in the historic Hlučín Region | Europe Explorer',description:'Discover Kravaře in Czech Silesia, with the Baroque Eichendorff château, St Bartholomew’s Church and the distinctive history of the Hlučín Region.',kicker:'Baroque grace in the Hlučín landscape',lead:'Kravaře brings together an elegant Baroque château, the striking outline of St Bartholomew’s Church and the distinctive story of the Hlučín Region, shaped by centuries of changing borders.',support:'Explore Kravaře, its landmarks and more places across Opavian Silesia on the Europe Explorer map.',cta:'Explore Kravaře on the map',storyTitle:'A town shaped by changing frontiers',story:'Kravaře first appears in written records in 1224. Its early history is linked to the Benešovice family, known as the Lords of Kravaře; their curled-arrow emblem later inspired the town’s coat of arms. Between 1721 and 1728, Jan Rudolf Eichendorff transformed the former manor site into a grand High Baroque château, drawing on the architecture of Vienna. A major fire in 1937 devastated much of the interior, while the Chapel of St Michael was the only room largely spared. Kravaře lies in the Hlučín Region, a borderland whose history changed when it passed to Prussia in 1742 and joined Czechoslovakia in 1920. The modern town also includes Kouty and Dvořisko, districts with their own historical roots. Together, these layers reveal a Silesian place shaped by cultural exchange, political borders and remarkable architecture.',factLabel:'Did you know?',fact:'The château’s Chapel of St Michael was the only interior space to escape the worst damage in the 1937 fire.',imageAlt:'The arcaded courtyard of Kravaře Baroque château',back:'Back to Europe Explorer'},
es:{locale:'es_ES',title:'Kravaře – un palacio barroco en la histórica región de Hlučín | Europe Explorer',description:'Descubre Kravaře, en la Silesia checa: el palacio barroco de los Eichendorff, la iglesia de San Bartolomé y la historia de la región de Hlučín.',kicker:'Elegancia barroca en el paisaje de Hlučín',lead:'Kravaře reúne un excepcional palacio barroco, la silueta de la iglesia de San Bartolomé y la historia singular de una región fronteriza entre Silesia y Moravia.',support:'Explora Kravaře, sus monumentos y otros lugares de la Silesia de Opava en el mapa de Europe Explorer.',cta:'Explorar Kravaře en el mapa',storyTitle:'Una ciudad marcada por fronteras cambiantes',story:'La primera mención escrita de Kravaře data de 1224. Su historia está vinculada a la familia Benešovice, conocida como los señores de Kravaře; su emblema, una flecha enrollada, inspiró el escudo municipal. Entre 1721 y 1728, Jan Rudolf Eichendorff transformó la antigua residencia señorial en un palacio barroco de gran representación, influido por la arquitectura vienesa. Un incendio en 1937 destruyó buena parte de los interiores, pero la capilla de San Miguel fue la única estancia que escapó prácticamente intacta. Kravaře se encuentra en la región de Hlučín, cuyo destino cambió al pasar a Prusia en 1742 y regresar a Checoslovaquia en 1920. La ciudad actual incluye también los barrios de Kouty y Dvořisko, cada uno con su propia trayectoria. Estas capas históricas explican la identidad singular de este rincón de Silesia.',factLabel:'¿Sabías que…?',fact:'La capilla de San Miguel del palacio fue el único interior que apenas sufrió daños en el incendio de 1937.',imageAlt:'Patio porticado del palacio barroco de Kravaře',back:'Volver a Europe Explorer'},
fr:{locale:'fr_FR',title:'Kravaře – un château baroque au cœur du pays de Hlučín | Europe Explorer',description:'Découvrez Kravaře en Silésie tchèque : le château baroque des Eichendorff, l’église Saint-Barthélemy et l’histoire du pays de Hlučín.',kicker:'L’élégance baroque dans le paysage de Hlučín',lead:'Kravaře associe un remarquable château baroque, la silhouette de l’église Saint-Barthélemy et l’histoire singulière d’une région frontalière entre Silésie et Moravie.',support:'Explorez Kravaře, ses monuments et d’autres lieux de Silésie d’Opava sur la carte Europe Explorer.',cta:'Explorer Kravaře sur la carte',storyTitle:'Une ville façonnée par les frontières',story:'La première mention écrite de Kravaře remonte à 1224. L’histoire du lieu est liée à la famille des Benešovice, connue comme les seigneurs de Kravaře ; leur emblème en forme de flèche enroulée a inspiré les armoiries de la ville. Entre 1721 et 1728, Jan Rudolf Eichendorff fit transformer l’ancien domaine en un château baroque marqué par l’architecture viennoise. Un incendie en 1937 détruisit une grande partie des intérieurs, mais la chapelle Saint-Michel fut le seul espace presque entièrement épargné. Kravaře se trouve dans le pays de Hlučín, région dont le destin changea lorsqu’elle fut cédée à la Prusse en 1742, avant de rejoindre la Tchécoslovaquie en 1920. La ville comprend aussi Kouty et Dvořisko, deux quartiers à l’histoire propre. Ces strates donnent à ce lieu silésien une identité culturelle singulière.',factLabel:'Le saviez-vous ?',fact:'La chapelle Saint-Michel du château fut le seul intérieur presque épargné par l’incendie de 1937.',imageAlt:'Cour à arcades du château baroque de Kravaře',back:'Retour à Europe Explorer'},
it:{locale:'it_IT',title:'Kravaře – un castello barocco nella storica regione di Hlučín | Europe Explorer',description:'Scopri Kravaře nella Slesia ceca: il castello barocco degli Eichendorff, la chiesa di San Bartolomeo e la storia della regione di Hlučín.',kicker:'Eleganza barocca nel paesaggio di Hlučín',lead:'Kravaře unisce uno straordinario castello barocco, il profilo della chiesa di San Bartolomeo e la storia particolare di una terra di confine tra Slesia e Moravia.',support:'Esplora Kravaře, i suoi monumenti e altri luoghi della Slesia di Opava sulla mappa Europe Explorer.',cta:'Esplora Kravaře sulla mappa',storyTitle:'Una città segnata da confini mutevoli',story:'La prima menzione scritta di Kravaře risale al 1224. La sua storia è legata alla famiglia dei Benešovice, nota come signori di Kravaře; il loro emblema, una freccia avvolta, ispirò lo stemma cittadino. Tra il 1721 e il 1728 Jan Rudolf Eichendorff trasformò l’antica residenza signorile in un castello barocco influenzato dall’architettura viennese. Un incendio nel 1937 distrusse gran parte degli interni, ma la cappella di San Michele fu l’unico ambiente a salvarsi quasi completamente. Kravaře si trova nella regione di Hlučín, territorio il cui destino cambiò quando passò alla Prussia nel 1742 e fu unito alla Cecoslovacchia nel 1920. La città odierna comprende anche Kouty e Dvořisko, quartieri con una propria storia. Questi diversi strati raccontano l’identità singolare di questo angolo di Slesia.',factLabel:'Lo sapevi?',fact:'La cappella di San Michele del castello fu l’unico ambiente interno quasi risparmiato dall’incendio del 1937.',imageAlt:'Cortile porticato del castello barocco di Kravaře',back:'Torna a Europe Explorer'},
nl:{locale:'nl_NL',title:'Kravaře – een barok kasteel in de historische regio Hlučín | Europe Explorer',description:'Ontdek Kravaře in Tsjechisch Silezië: het barokke kasteel van de familie Eichendorff, de Sint-Bartholomeüskerk en de geschiedenis van Hlučín.',kicker:'Barokke elegantie in het landschap van Hlučín',lead:'Kravaře verenigt een bijzonder barok kasteel, de markante contouren van de Sint-Bartholomeüskerk en het eigenzinnige verhaal van een grensstreek tussen Silezië en Moravië.',support:'Ontdek Kravaře, de monumenten en meer plekken in Opava-Silezië op de kaart van Europe Explorer.',cta:'Ontdek Kravaře op de kaart',storyTitle:'Een stad gevormd door verschuivende grenzen',story:'De eerste schriftelijke vermelding van Kravaře dateert uit 1224. De geschiedenis is verbonden met de familie Benešovice, bekend als de heren van Kravaře; hun gekrulde pijl werd het voorbeeld voor het stadswapen. Tussen 1721 en 1728 liet Jan Rudolf Eichendorff het oudere landgoed ombouwen tot een representatief barok kasteel, beïnvloed door de Weense architectuur. Een zware brand in 1937 verwoestte grote delen van het interieur, maar de kapel van Sint-Michaël bleef als enige ruimte vrijwel gespaard. Kravaře ligt in de regio Hlučín, een grensgebied waarvan de geschiedenis veranderde toen het in 1742 bij Pruisen kwam en in 1920 bij Tsjechoslowakije werd gevoegd. De huidige stad omvat ook Kouty en Dvořisko, wijken met een eigen verleden. Samen tonen deze historische lagen de veelzijdige identiteit van deze Silezische plaats.',factLabel:'Wist je dat?',fact:'De Michaëlskapel in het kasteel was de enige binnenruimte die de brand van 1937 vrijwel ongeschonden doorstond.',imageAlt:'De arcadebinnenplaats van het barokke kasteel van Kravaře',back:'Terug naar Europe Explorer'}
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
    '<span aria-current="page">Kravaře</span></nav>'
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
      name: 'Kravaře',
      alternateName: ['Krawarn'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.9325, longitude: 18.004166667 },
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
        { '@type': 'ListItem', position: 3, name: 'Kravaře', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-kravare')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Kravaře</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4896" height="3672" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Independent city destination: no municipality parent page is generated.
