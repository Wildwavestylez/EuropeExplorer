import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/havirov'
const CENTER = { lat: '49.780000', lon: '18.430064', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Hav%C3%AD%C5%99ov_-_Hlavn%C3%AD_t%C5%99%C3%ADda.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hav%C3%AD%C5%99ov_-_Hlavn%C3%AD_t%C5%99%C3%ADda.jpg',
  author: 'Petr Michalik',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
    "title": "Havířov – město Sorely, hornické historie a nečekaných kontrastů | Europe Explorer",
    "description": "Objevte Havířov: socialistický realismus na Hlavní třídě, poválečné město i Kotulovu dřevěnku z roku 1781.",
    "kicker": "Město, které vyrostlo z průmyslového příběhu",
    "lead": "Havířov nemá středověké uličky. Jeho charakter utvářela poválečná výstavba, hornická historie a osobitá architektura Sorely, která dodnes dává centru nezaměnitelnou podobu.",
    "support": "Další zajímavosti z Havířova a okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat Havířov na mapě",
    "storyTitle": "Město postavené pro novou dobu",
    "story": "Havířov patří k nejmladším českým městům, ale jeho příběh nezačíná na prázdné stránce. Po druhé světové válce potřeboval ostravsko-karvinský revír nové bydlení pro tisíce horníků a hutníků. První sídliště se začala stavět už roku 1947 na území tehdejších obcí a 4. prosince 1955 získal Havířov městská práva. Jeho nové centrum vznikalo podle promyšleného urbanistického plánu a dodnes překvapuje souborem socialistického realismu, známým jako Sorela. Na Hlavní třídě se střídají podloubí, zdobené fasády, sgrafita a sochařské detaily, které dávají městu neobvyklou tvář. Jen o několik ulic dál připomíná Kotulova dřevěnka z roku 1781 dobu, kdy tu místo městských bloků stály slezské usedlosti. Havířov tak vypráví dva příběhy najednou: staré Těšínsko i ambiciózní poválečný experiment.",
    "factLabel": "Věděli jste?",
    "fact": "Kotulova dřevěnka z roku 1781 je posledním dokladem původní venkovské zástavby na území dnešního Havířova.",
    "imageAlt": "Hlavní třída v Havířově s architekturou socialistického realismu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Havířov – Sorela-Architektur und die Geschichte einer neuen Stadt | Europe Explorer",
    "description": "Entdecken Sie Havířov: sozialistischer Realismus an der Hlavní třída und das historische Kotulova-Holzhaus.",
    "kicker": "Eine Stadt aus der Industriegeschichte",
    "lead": "Havířov besitzt keine mittelalterlichen Gassen. Sein Charakter entstand durch den Nachkriegsbau, die Bergbaugeschichte und die eigenwillige Sorela-Architektur, die das Zentrum bis heute prägt.",
    "support": "Weitere Sehenswürdigkeiten in Havířov und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Havířov auf der Karte entdecken",
    "storyTitle": "Eine Stadt für eine neue Zeit",
    "story": "Havířov gehört zu den jüngsten Städten Tschechiens. Nach dem Zweiten Weltkrieg brauchte das Industriegebiet Ostrava–Havířov Wohnungen für Tausende Berg- und Hüttenarbeiter. Ab 1947 entstanden erste Siedlungen auf dem Gebiet umliegender Gemeinden; am 4. Dezember 1955 erhielt Havířov Stadtrechte. Das Zentrum folgte einem klaren städtebaulichen Plan. Bis heute prägt es ein Ensemble des sozialistischen Realismus, bekannt als Sorela. Entlang der Hlavní třída wechseln sich Arkaden, verzierte Fassaden, Sgraffiti und plastische Details ab. Das 1781 errichtete Kotulova-Holzhaus erinnert an die älteren schlesischen Bauernhöfe, die hier vor der neuen Stadt standen. Havířov verbindet so das ländliche Erbe des Teschener Landes mit einem ambitionierten Nachkriegsprojekt, das die Region veränderte.",
    "factLabel": "Schon gewusst?",
    "fact": "Das 1781 errichtete Kotulova-Holzhaus ist das letzte Zeugnis der ursprünglichen ländlichen Bebauung im heutigen Havířov.",
    "imageAlt": "Die Hlavní třída in Havířov mit Architektur des sozialistischen Realismus",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Havířov – Sorela architecture and the story of a post-war city | Europe Explorer",
    "description": "Discover Havířov, from the socialist-realist buildings of Hlavní třída to the 1781 Kotula timber cottage.",
    "kicker": "A city shaped by an industrial age",
    "lead": "Havířov has no medieval lanes. Its character was shaped by post-war construction, mining history and the distinctive Sorela architecture that still defines its centre.",
    "support": "More places in Havířov and the surrounding area are gradually being added to the Europe Explorer map.",
    "cta": "Explore Havířov on the map",
    "storyTitle": "A city built for a new era",
    "story": "Havířov is one of the Czech Republic’s youngest cities. After the Second World War, the Ostrava–Karviná industrial district needed homes for thousands of miners and steelworkers. The first estates appeared in 1947 on land belonging to neighbouring villages; on 4 December 1955, Havířov gained town status. Its centre followed a planned urban design and preserves a striking ensemble of socialist-realist architecture known as Sorela. Along Hlavní třída, arcades, decorated façades, sgraffito and sculptural details give the city a distinctive appearance. Nearby, the 1781 Kotula timber cottage recalls the older Silesian farmsteads that stood here before the new town. Havířov brings together the rural heritage of the Těšín region and the ambitious post-war project that reshaped it.",
    "factLabel": "Did you know?",
    "fact": "Built in 1781, the Kotula timber cottage is the last surviving example of the original rural settlement within today’s Havířov.",
    "imageAlt": "Hlavní třída in Havířov, lined with socialist-realist architecture",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Havířov – arquitectura Sorela y la historia de una ciudad de posguerra | Europe Explorer",
    "description": "Descubre Havířov: el realismo socialista de Hlavní třída y la casa tradicional Kotulova de 1781.",
    "kicker": "Una ciudad marcada por la era industrial",
    "lead": "Havířov no tiene callejuelas medievales. Su identidad nació de la construcción de posguerra, la minería y la singular arquitectura Sorela que todavía define su centro.",
    "support": "Estamos incorporando poco a poco más lugares de Havířov y sus alrededores al mapa de Europe Explorer.",
    "cta": "Explorar Havířov en el mapa",
    "storyTitle": "Una ciudad construida para una nueva época",
    "story": "Havířov es una de las ciudades más jóvenes de Chequia. Tras la Segunda Guerra Mundial, la cuenca industrial de Ostrava y Karviná necesitaba viviendas para miles de mineros y trabajadores siderúrgicos. Los primeros barrios se construyeron en 1947 sobre terrenos de pueblos vecinos; el 4 de diciembre de 1955, Havířov obtuvo el título de ciudad. Su centro siguió un plan urbanístico definido y conserva un conjunto singular de arquitectura del realismo socialista, conocido como Sorela. En Hlavní třída se suceden soportales, fachadas ornamentadas, esgrafiados y detalles escultóricos. La casa de madera Kotulova, construida en 1781, recuerda las antiguas granjas silesianas que precedieron a la nueva ciudad. Havířov reúne la herencia rural de Těšín y el ambicioso proyecto urbano de la posguerra.",
    "factLabel": "¿Sabías que…?",
    "fact": "Construida en 1781, la casa de madera Kotulova es el último testimonio del antiguo asentamiento rural en el actual Havířov.",
    "imageAlt": "Hlavní třída en Havířov, con edificios de arquitectura del realismo socialista",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Havířov – architecture Sorela et histoire d’une ville d’après-guerre | Europe Explorer",
    "description": "Découvrez Havířov, son architecture socialiste de Hlavní třída et la maison traditionnelle Kotulova de 1781.",
    "kicker": "Une ville façonnée par l’ère industrielle",
    "lead": "Havířov n’a pas de ruelles médiévales. Son identité est née de la reconstruction d’après-guerre, de l’histoire minière et de l’architecture Sorela qui marque encore son centre.",
    "support": "Nous ajoutons progressivement d’autres lieux de Havířov et de ses environs à la carte Europe Explorer.",
    "cta": "Explorer Havířov sur la carte",
    "storyTitle": "Une ville construite pour une nouvelle époque",
    "story": "Havířov compte parmi les villes les plus récentes de Tchéquie. Après la Seconde Guerre mondiale, le bassin industriel d’Ostrava et de Karviná devait loger des milliers de mineurs et d’ouvriers. Les premiers ensembles furent construits dès 1947 sur les terres des villages voisins ; le 4 décembre 1955, Havířov obtint le statut de ville. Son centre suivit un plan urbain précis et conserve un ensemble remarquable d’architecture du réalisme socialiste, connu sous le nom de Sorela. Le long de Hlavní třída, arcades, façades ornées, sgraffites et détails sculptés composent un paysage singulier. La maison en bois Kotulova, bâtie en 1781, rappelle les anciennes fermes silésiennes. Havířov fait dialoguer l’héritage rural de Těšín et un ambitieux projet d’après-guerre.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Construite en 1781, la maison en bois Kotulova est le dernier témoin de l’ancien habitat rural sur le territoire de Havířov.",
    "imageAlt": "Hlavní třída à Havířov et ses bâtiments de style réaliste socialiste",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Havířov – architettura Sorela e la storia di una città del dopoguerra | Europe Explorer",
    "description": "Scopri Havířov: il realismo socialista di Hlavní třída e la casa tradizionale Kotulova del 1781.",
    "kicker": "Una città plasmata dall’era industriale",
    "lead": "Havířov non ha vicoli medievali. La sua identità nasce dall’edilizia del dopoguerra, dalla storia mineraria e dall’architettura Sorela che ancora caratterizza il centro.",
    "support": "Aggiungiamo gradualmente alla mappa di Europe Explorer altri luoghi di Havířov e dei suoi dintorni.",
    "cta": "Esplora Havířov sulla mappa",
    "storyTitle": "Una città costruita per una nuova epoca",
    "story": "Havířov è una delle città più giovani della Repubblica Ceca. Dopo la Seconda guerra mondiale, il distretto industriale di Ostrava e Karviná aveva bisogno di alloggi per migliaia di minatori e operai. I primi quartieri sorsero nel 1947 sui territori dei villaggi vicini; il 4 dicembre 1955 Havířov ottenne lo status di città. Il centro seguì un piano urbanistico preciso e conserva un insieme notevole di architettura del realismo socialista, noto come Sorela. Lungo Hlavní třída si alternano portici, facciate decorate, sgraffiti e dettagli scultorei. La casa in legno Kotulova, costruita nel 1781, ricorda le antiche fattorie della Slesia. Havířov unisce l’eredità rurale della regione di Těšín e l’ambizioso progetto urbano del dopoguerra.",
    "factLabel": "Lo sapevi?",
    "fact": "Costruita nel 1781, la casa in legno Kotulova è l’ultima testimonianza dell’insediamento rurale originario nell’attuale Havířov.",
    "imageAlt": "Hlavní třída a Havířov, con edifici in stile realismo socialista",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Havířov – Sorela-architectuur en het verhaal van een naoorlogse stad | Europe Explorer",
    "description": "Ontdek Havířov: socialistisch-realistische architectuur aan de Hlavní třída en het houten huis Kotulova uit 1781.",
    "kicker": "Een stad gevormd door het industriële tijdperk",
    "lead": "Havířov heeft geen middeleeuwse straatjes. De stad kreeg haar karakter door de naoorlogse bouw, de mijnbouwgeschiedenis en de bijzondere Sorela-architectuur in het centrum.",
    "support": "We voegen geleidelijk meer plekken in Havířov en omgeving toe aan de kaart van Europe Explorer.",
    "cta": "Ontdek Havířov op de kaart",
    "storyTitle": "Een stad gebouwd voor een nieuw tijdperk",
    "story": "Havířov is een van de jongste steden van Tsjechië. Na de Tweede Wereldoorlog had het industriegebied Ostrava–Karviná woningen nodig voor duizenden mijnwerkers en staalarbeiders. De eerste woonwijken verrezen vanaf 1947 op grondgebied van omliggende dorpen; op 4 december 1955 kreeg Havířov stadsrechten. Het centrum werd volgens een stedenbouwkundig plan aangelegd en heeft een bijzonder ensemble van socialistisch-realistische architectuur, bekend als Sorela. Langs de Hlavní třída wisselen arcades, versierde gevels, sgrafitto en beeldhouwwerk elkaar af. Het houten huis Kotulova uit 1781 herinnert aan de oudere Silezische boerderijen die hier stonden. Havířov verbindt het landelijke erfgoed van de regio Těšín met het ambitieuze naoorlogse stadsproject.",
    "factLabel": "Wist je dat?",
    "fact": "Het houten huis Kotulova uit 1781 is het laatste overblijfsel van de oorspronkelijke landelijke bebouwing in het huidige Havířov.",
    "imageAlt": "De Hlavní třída in Havířov met socialistisch-realistische architectuur",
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
    '<span aria-current="page">Havířov</span></nav>'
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
      name: 'Havířov',
      alternateName: ['Hawierzów'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.780000, longitude: 18.430064 },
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
        { '@type': 'ListItem', position: 3, name: 'Havířov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-havirov')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Havířov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3204" height="1785" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
