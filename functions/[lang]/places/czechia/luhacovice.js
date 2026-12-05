import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/luhacovice'
const CENTER = { lat: '49.106225', lon: '17.761664', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Luha%C4%8Dovice%2C_Jurkovi%C4%8D%C5%AFv_d%C5%AFm_a_kolon%C3%A1da.jpg/1280px-Luha%C4%8Dovice%2C_Jurkovi%C4%8D%C5%AFv_d%C5%AFm_a_kolon%C3%A1da.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Luha%C4%8Dovice,_Jurkovi%C4%8D%C5%AFv_d%C5%AFm_a_kolon%C3%A1da.jpg",
  "author": "Palickap",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY = {
  "cs": "Česká republika",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Luhačovice – lázně Dušana Jurkoviče a pramen Vincentka | Europe Explorer",
    "description": "Poznejte Luhačovice: Jurkovičův dům, lázeňskou kolonádu, Vincentku a architekturu v údolí Bílých Karpat.",
    "kicker": "Lázeňské město, kde se lidová secese potkává s minerálními prameny",
    "lead": "Luhačovice mají vlastní architektonický rukopis: barevné stavby Dušana Jurkoviče, kolonádu a prameny, které daly místu věhlas.",
    "support": "Na mapě Europe Exploreru objevujte Jurkovičův dům, kolonádu, Vincentku, lázeňský park i další místa v údolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Prameny, které inspirovaly architekturu",
    "story": "Prameny v údolí Šťávnice znali lidé dávno před vznikem dnešních lázní. Roku 1669 popsal brněnský lékař Jan Hertod z Todtenfeldu jejich účinky v latinském spise a pomohl rozšířit pověst zdejší vody. Rozvoj podpořil rod Serényiů, který získal panství roku 1629; roku 1792 dostal hlavní pramen jméno Vincentka. V 19. století se Luhačovice proměnily ve vyhledávané lázeňské místo. Jejich podobu zásadně změnil architekt Dušan Jurkovič, jenž zde v letech 1902–1914 spojoval valašskou a slovenskou lidovou inspiraci s moderní secesí. Janův dům přestavěl na dnešní Jurkovičův dům a navrhl také Chaloupku či Jestřabí. Barevné hrázdění, dřevo a vyřezávané ornamenty daly lázním nezaměnitelný výraz. Pozdější kapitolu představuje kolonáda s halou Vincentky od Oskara Pořísky.",
    "factLabel": "Věděli jste?",
    "fact": "Jurkovičův dům vznikl přestavbou staršího Janova domu v roce 1902. Architekt spojil dvě původní budovy do jednoho výrazného lázeňského celku.",
    "imageAlt": "Jurkovičův dům a lázeňská kolonáda v Luhačovicích",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Luhačovice – Jurkovičs Kurarchitektur und die Quelle Vincentka | Europe Explorer",
    "description": "Entdecken Sie Luhačovice mit dem Jurkovič-Haus, der Kolonnade, der Quelle Vincentka und der Architektur der Weißen Karpaten.",
    "kicker": "Ein Kurort zwischen Volkskunst, Jugendstil und Mineralquellen",
    "lead": "Luhačovice besitzt eine unverwechselbare Architektur: farbenfrohe Bauten von Dušan Jurkovič, eine Kolonnade und berühmte Mineralquellen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Jurkovič-Haus, die Kolonnade, Vincentka, den Kurpark und weitere Orte im Tal.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Quellen, die Architektur inspirierten",
    "story": "Die Quellen im Tal der Šťávnice waren schon lange vor dem heutigen Kurort bekannt. 1669 beschrieb der Brünner Arzt Jan Hertod von Todtenfeld ihre Wirkung in einer lateinischen Schrift und machte das Wasser bekannter. Die Familie Serényi, die das Gebiet 1629 erwarb, förderte seine Nutzung; 1792 erhielt die Hauptquelle den Namen Vincentka. Im 19. Jahrhundert entwickelte sich Luhačovice zu einem beliebten Heilbad. Sein unverwechselbares Gesicht prägte der Architekt Dušan Jurkovič, der hier zwischen 1902 und 1914 walachische und slowakische Volkskunst mit dem Jugendstil verband. Er gestaltete das frühere Janův dům zum heutigen Jurkovič-Haus um und entwarf auch Chaloupka und Jestřabí. Farbenfrohes Fachwerk, Holz und geschnitzte Ornamente gaben dem Kurviertel seinen besonderen Charakter.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Jurkovič-Haus entstand 1902 durch den Umbau des älteren Janův dům. Der Architekt verband dabei zwei ursprüngliche Gebäude zu einem markanten Kurhaus.",
    "imageAlt": "Jurkovič-Haus und Kurkolonnade in Luhačovice",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Luhačovice – Jurkovič spa architecture and the Vincentka spring | Europe Explorer",
    "description": "Explore Luhačovice, its Jurkovič House, spa colonnade, Vincentka mineral spring and White Carpathian setting.",
    "kicker": "A spa town shaped by folk-inspired Art Nouveau and mineral springs",
    "lead": "Luhačovice has a distinctive architectural identity: colourful buildings by Dušan Jurkovič, a graceful colonnade and celebrated mineral springs.",
    "support": "Explore Jurkovič House, the colonnade, Vincentka spring, the spa park and more places in the valley on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Springs that inspired an architectural landmark",
    "story": "The springs in the Šťávnice valley were known long before Luhačovice became a spa town. In 1669, Brno physician Jan Hertod of Todtenfeld described their properties in a Latin work, helping spread the reputation of the local waters. The Serényi family, which acquired the estate in 1629, encouraged their use; in 1792, the principal spring received the name Vincentka. During the 19th century, Luhačovice grew into a sought-after health resort. Its distinctive character was shaped by architect Dušan Jurkovič, who worked here from 1902 to 1914, blending folk traditions from Moravian Wallachia and Slovakia with Art Nouveau. He transformed the former Janův dům into the celebrated Jurkovič House and designed buildings including Chaloupka and Jestřabí.",
    "factLabel": "Did you know?",
    "fact": "Jurkovič House was created in 1902 by transforming the older Janův dům. The architect joined two earlier buildings into one distinctive spa complex.",
    "imageAlt": "Jurkovič House and the spa colonnade in Luhačovice",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Luhačovice – arquitectura termal de Jurkovič y la fuente Vincentka | Europe Explorer",
    "description": "Descubre Luhačovice, la Casa Jurkovič, la columnata termal, la fuente Vincentka y el paisaje de los Cárpatos Blancos.",
    "kicker": "Un balneario entre el modernismo popular y las aguas minerales",
    "lead": "Luhačovice destaca por las coloridas obras de Dušan Jurkovič, su columnata y los manantiales minerales que dieron fama al balneario.",
    "support": "Explora en el mapa de Europe Explorer la Casa Jurkovič, la columnata, Vincentka, el parque termal y otros rincones del valle.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Manantiales que inspiraron una arquitectura singular",
    "story": "Los manantiales del valle del Šťávnice ya eran conocidos antes de que Luhačovice se convirtiera en balneario. En 1669, el médico de Brno Jan Hertod de Todtenfeld describió sus propiedades en una obra en latín y difundió la fama de estas aguas. La familia Serényi, propietaria del señorío desde 1629, impulsó su aprovechamiento; en 1792, el manantial principal recibió el nombre de Vincentka. Durante el siglo XIX, Luhačovice se consolidó como destino termal. Su carácter quedó marcado por Dušan Jurkovič, que trabajó aquí entre 1902 y 1914 y combinó motivos populares de Moravia y Eslovaquia con el modernismo. Transformó la antigua casa Janův dům en la célebre Casa Jurkovič y diseñó edificios como Chaloupka y Jestřabí.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Casa Jurkovič nació en 1902 de la reforma de la antigua casa Janův dům. El arquitecto unió dos edificios anteriores en un conjunto termal singular.",
    "imageAlt": "Casa Jurkovič y columnata termal de Luhačovice",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Luhačovice – architecture thermale de Jurkovič et source Vincentka | Europe Explorer",
    "description": "Découvrez Luhačovice, la maison Jurkovič, la colonnade thermale, la source Vincentka et les Carpates blanches.",
    "kicker": "Une ville thermale entre art nouveau populaire et eaux minérales",
    "lead": "Luhačovice se distingue par les bâtiments colorés de Dušan Jurkovič, sa colonnade et ses sources minérales réputées.",
    "support": "Explorez sur la carte Europe Explorer la maison Jurkovič, la colonnade, la source Vincentka, le parc thermal et la vallée.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des sources à l’origine d’une architecture singulière",
    "story": "Les sources de la vallée de la Šťávnice étaient connues bien avant la création de la station thermale. En 1669, le médecin de Brno Jan Hertod de Todtenfeld décrivit leurs propriétés dans un ouvrage latin et contribua à faire connaître ces eaux. La famille Serényi, qui acquit le domaine en 1629, encouragea leur exploitation ; en 1792, la source principale reçut le nom de Vincentka. Au XIXe siècle, Luhačovice devint une station thermale réputée. Son identité fut profondément marquée par Dušan Jurkovič, qui travailla ici de 1902 à 1914 en associant traditions populaires valaques et slovaques et style Art nouveau. Il transforma l’ancien Janův dům en célèbre maison Jurkovič et conçut notamment Chaloupka et Jestřabí.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La maison Jurkovič fut créée en 1902 par la transformation de l’ancien Janův dům. L’architecte réunit deux bâtiments préexistants en un ensemble thermal remarquable.",
    "imageAlt": "Maison Jurkovič et colonnade thermale de Luhačovice",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Luhačovice – architettura termale di Jurkovič e sorgente Vincentka | Europe Explorer",
    "description": "Scopri Luhačovice, la Casa Jurkovič, il colonnato termale, la sorgente Vincentka e i Carpazi Bianchi.",
    "kicker": "Una città termale tra Liberty popolare e acque minerali",
    "lead": "Luhačovice si distingue per gli edifici colorati di Dušan Jurkovič, il colonnato e le celebri sorgenti minerali.",
    "support": "Esplora sulla mappa di Europe Explorer la Casa Jurkovič, il colonnato, la sorgente Vincentka, il parco termale e la valle.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Le sorgenti che ispirarono un’architettura unica",
    "story": "Le sorgenti della valle dello Šťávnice erano conosciute molto prima della nascita dell’attuale località termale. Nel 1669 il medico di Brno Jan Hertod di Todtenfeld ne descrisse le proprietà in un’opera latina, diffondendo la fama delle acque locali. La famiglia Serényi, che acquisì il feudo nel 1629, ne promosse lo sfruttamento; nel 1792 la sorgente principale ricevette il nome di Vincentka. Nel XIX secolo Luhačovice divenne una rinomata stazione termale. Il suo carattere fu segnato da Dušan Jurkovič, che lavorò qui dal 1902 al 1914 fondendo motivi popolari della Valacchia morava e della Slovacchia con lo stile Liberty. Trasformò l’antica casa Janův dům nell’odierna Casa Jurkovič e progettò edifici come Chaloupka e Jestřabí.",
    "factLabel": "Lo sapevi?",
    "fact": "La Casa Jurkovič nacque nel 1902 dalla ristrutturazione dell’antica casa Janův dům. L’architetto riunì due edifici preesistenti in un complesso termale originale.",
    "imageAlt": "Casa Jurkovič e colonnato termale a Luhačovice",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Luhačovice – kuurarchitectuur van Jurkovič en de bron Vincentka | Europe Explorer",
    "description": "Ontdek Luhačovice met het Jurkovič-huis, de kuurcolonnade, mineraalbron Vincentka en het landschap van de Witte Karpaten.",
    "kicker": "Een kuuroord vol volkskunst, art nouveau en mineraalbronnen",
    "lead": "Luhačovice heeft een eigen architectonische signatuur: kleurrijke gebouwen van Dušan Jurkovič, een colonnade en beroemde bronnen.",
    "support": "Ontdek op de Europe Explorer-kaart het Jurkovič-huis, de colonnade, de bron Vincentka, het kuurpark en meer plekken in het dal.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Bronnen die architectuur inspireerden",
    "story": "De bronnen in het dal van de Šťávnice waren al bekend lang voordat Luhačovice een kuuroord werd. In 1669 beschreef de arts Jan Hertod uit Brno hun eigenschappen in een Latijns werk, waardoor het water meer bekendheid kreeg. De familie Serényi, die het landgoed in 1629 verwierf, stimuleerde het gebruik van de bronnen; in 1792 kreeg de belangrijkste bron de naam Vincentka. In de negentiende eeuw groeide Luhačovice uit tot een geliefd kuuroord. Architect Dušan Jurkovič gaf de plaats een eigen gezicht. Tussen 1902 en 1914 verbond hij volksmotieven uit Moravisch Walachije en Slowakije met de art nouveau. Hij verbouwde het voormalige Janův dům tot het beroemde Jurkovič-huis en ontwierp onder meer Chaloupka en Jestřabí.",
    "factLabel": "Wist je dat?",
    "fact": "Het Jurkovič-huis ontstond in 1902 door de verbouwing van het oudere Janův dům. De architect voegde twee bestaande gebouwen samen tot één bijzonder kuurcomplex.",
    "imageAlt": "Jurkovič-huis en de kuurcolonnade in Luhačovice",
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
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Luhačovice</span></nav>'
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
      name: 'Luhačovice',
      alternateName: ['Luhatschowitz'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín District, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.106225, longitude: 17.761664 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Luhačovice', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-vizovice')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Luhačovice</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4000" height="3000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
