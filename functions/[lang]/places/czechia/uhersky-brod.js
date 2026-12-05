import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/uhersky-brod'
const CENTER = { lat: '49.024923', lon: '17.647382', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Uhersk%C3%BD_Brod_n%C3%A1m%C4%9Bst%C3%AD.JPG/1280px-Uhersk%C3%BD_Brod_n%C3%A1m%C4%9Bst%C3%AD.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Uhersk%C3%BD_Brod_n%C3%A1m%C4%9Bst%C3%AD.JPG",
  "author": "Vojtěch Dočkal",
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
    "title": "Uherský Brod – královské město Komenského | Europe Explorer",
    "description": "Objevte Uherský Brod: historickou radnici s Černým Jankem, muzeum Jana Amose Komenského a bránu do Bílých Karpat.",
    "kicker": "Královské město na staré moravsko-uherské hranici",
    "lead": "Uherský Brod spojuje středověký příběh královského města s odkazem Jana Amose Komenského. Historické náměstí, radnice, klášter i kostely vytvářejí osobitou atmosféru jihovýchodní Moravy.",
    "support": "Na mapě objevujte historické centrum, Muzeum Jana Amose Komenského, hvězdárnu i cesty směrem k Bílým Karpatům.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od dávného brodu ke královskému městu",
    "story": "Uherský Brod patří k nejstarším sídlům jihovýchodní Moravy. Jeho jméno připomíná brod přes řeku Olšavu, kolem něhož se ve středověku rozvíjela osada na hranici Moravy a Uher. První písemná zmínka pochází z roku 1131. Dne 29. října 1272 povýšil Přemysl Otakar II. Brod na královské město a udělil mu obchodní privilegia. Za pánů z Kunovic zažilo město rozkvět. Na Masarykově náměstí stojí radnice s figurkou Černého Janka; podle pověsti varovala obyvatele před kuruckým útokem a hodinový stroj pochází z roku 1723. Uherský Brod je spojen s Janem Amosem Komenským, jehož dětství se váže k regionu a kterému je věnováno zdejší muzeum. Historické centrum s kostely, klášterem, zámkem a zbytky opevnění je památkovou zónou od roku 1990.",
    "factLabel": "Věděli jste?",
    "fact": "Královské město získal Uherský Brod 29. října 1272. Radniční hodinový stroj s figurkou Černého Janka pochází z roku 1723.",
    "imageAlt": "Masarykovo náměstí s historickou radnicí v Uherském Brodě",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Uherský Brod – Königsstadt und Stadt von Comenius | Europe Explorer",
    "description": "Entdecken Sie Uherský Brod mit historischem Rathaus, Comenius-Museum und Wegen in die Weißen Karpaten.",
    "kicker": "Königsstadt an der historischen mährisch-ungarischen Grenze",
    "lead": "Uherský Brod verbindet die Geschichte einer mittelalterlichen Königsstadt mit dem Erbe von Jan Amos Komenský. Der historische Platz, das Rathaus, das Kloster und die Kirchen prägen den Charakter Südostmährens.",
    "support": "Entdecken Sie auf der Karte die Altstadt, das Comenius-Museum, die Sternwarte und Wege in Richtung der Weißen Karpaten.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von der Furt zur königlichen Stadt",
    "story": "Uherský Brod zählt zu den ältesten Orten Südostmährens. Sein Name erinnert an eine Furt durch die Olšava, an der sich einst eine Siedlung an der Grenze zwischen Mähren und Ungarn entwickelte. Am 29. Oktober 1272 erhob Přemysl Ottokar II. Brod zur königlichen Stadt und verlieh ihm Handelsprivilegien. Auf dem Masaryk-Platz steht das Rathaus mit der Figur des Schwarzen Janek. Der Legende nach warnte sie vor einem Angriff der Kuruzen; das Uhrwerk stammt aus dem Jahr 1723. Uherský Brod ist auch mit Jan Amos Komenský verbunden, dessen Kindheit mit der Region verknüpft ist. Das örtliche Museum erinnert an sein Leben und Werk. Die Altstadt mit Kirchen, Kloster, Schloss und Resten der Befestigung ist seit 1990 eine Denkmalzone. Wanderwege führen in die Weißen Karpaten.",
    "factLabel": "Schon gewusst?",
    "fact": "Uherský Brod erhielt am 29. Oktober 1272 das Stadtrecht als königliche Stadt. Das Uhrwerk des Rathauses mit der Figur des Schwarzen Janek stammt aus dem Jahr 1723.",
    "imageAlt": "Masaryk-Platz mit dem historischen Rathaus in Uherský Brod",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Uherský Brod – a royal town linked to Comenius | Europe Explorer",
    "description": "Explore Uherský Brod, its historic town hall, Comenius Museum and gateway to the White Carpathians.",
    "kicker": "A royal town on the historic Moravian-Hungarian frontier",
    "lead": "Uherský Brod brings together the story of a medieval royal town and the legacy of Jan Amos Comenius. Its historic square, town hall, monastery and churches give this corner of south-eastern Moravia a distinctive character.",
    "support": "Explore the historic centre, the Jan Amos Comenius Museum, the observatory and routes towards the White Carpathians on the map.",
    "cta": "Explore on the map",
    "storyTitle": "From a river crossing to a royal town",
    "story": "Uherský Brod is one of the oldest towns in south-eastern Moravia. Its name recalls a ford across the Olšava River, where a settlement grew on the historic frontier between Moravia and Hungary. On 29 October 1272, King Ottokar II raised Brod to the status of a royal town and granted it trading privileges. On Masaryk Square, the town hall is topped by a figure known as Black Janek. Local legend says he warned residents of an attack by kuruc troops; the clock mechanism dates from 1723. The town is also associated with Jan Amos Comenius, whose childhood is linked to the region; the local museum is dedicated to his life and work. The historic centre, with churches, a monastery, a château and remains of town fortifications, has been an urban conservation zone since 1990.",
    "factLabel": "Did you know?",
    "fact": "Uherský Brod became a royal town on 29 October 1272. The town hall clock mechanism, with its Black Janek figure, dates from 1723.",
    "imageAlt": "Masaryk Square and the historic town hall in Uherský Brod",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Uherský Brod – ciudad real y legado de Comenius | Europe Explorer",
    "description": "Descubre Uherský Brod, su ayuntamiento histórico, el museo de Comenius y la entrada a los Cárpatos Blancos.",
    "kicker": "Ciudad real en la antigua frontera entre Moravia y Hungría",
    "lead": "Uherský Brod reúne la historia de una ciudad real medieval y el legado de Jan Amos Comenius. Su plaza histórica, el ayuntamiento, el monasterio y las iglesias dan carácter a este rincón del sureste de Moravia.",
    "support": "Explora en el mapa el centro histórico, el Museo de Jan Amos Comenius, el observatorio y las rutas hacia los Cárpatos Blancos.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De un vado fluvial a ciudad real",
    "story": "Uherský Brod es una de las localidades más antiguas del sureste de Moravia. Su nombre recuerda un vado sobre el río Olšava, junto al cual surgió un asentamiento en la antigua frontera entre Moravia y Hungría. El 29 de octubre de 1272, el rey Přemysl Otakar II concedió a Brod el rango de ciudad real y privilegios comerciales. En la plaza Masaryk se alza el ayuntamiento, coronado por la figura de Janek Negro. Según la leyenda, avisó de un ataque de las tropas kurucas; el mecanismo del reloj data de 1723. La ciudad también está vinculada a Jan Amos Comenius, cuya infancia se relaciona con la región; el museo local está dedicado a su vida y obra. El centro histórico, con iglesias, monasterio, castillo y restos de murallas, es zona de conservación urbana desde 1990.",
    "factLabel": "¿Sabías que…?",
    "fact": "Uherský Brod obtuvo el rango de ciudad real el 29 de octubre de 1272. El mecanismo del reloj del ayuntamiento, con la figura de Janek Negro, data de 1723.",
    "imageAlt": "Plaza Masaryk y ayuntamiento histórico de Uherský Brod",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Uherský Brod – cité royale et héritage de Comenius | Europe Explorer",
    "description": "Découvrez Uherský Brod, son hôtel de ville historique, le musée Comenius et les Carpates blanches.",
    "kicker": "Une cité royale sur l’ancienne frontière moravo-hongroise",
    "lead": "Uherský Brod associe l’histoire d’une cité royale médiévale à l’héritage de Jan Amos Comenius. Sa place historique, son hôtel de ville, son monastère et ses églises donnent à cette partie du sud-est de la Moravie un caractère singulier.",
    "support": "Explorez sur la carte le centre historique, le musée Jan Amos Comenius, l’observatoire et les itinéraires vers les Carpates blanches.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’un gué fluvial à une cité royale",
    "story": "Uherský Brod est l’une des plus anciennes localités du sud-est de la Moravie. Son nom évoque un gué sur la rivière Olšava, près duquel se développa un village à l’ancienne frontière entre la Moravie et la Hongrie. Le 29 octobre 1272, le roi Přemysl Otakar II éleva Brod au rang de ville royale. Sur la place Masaryk se dresse l’hôtel de ville, surmonté de la figurine du « Janek noir ». Selon la légende, elle avertit les habitants d’une attaque des troupes kuruc ; le mécanisme de l’horloge date de 1723. La ville est aussi liée à Jan Amos Comenius, dont l’enfance est associée à la région ; le musée local lui est consacré. Le centre historique, avec ses églises, son monastère, son château et des vestiges de remparts, est une zone de conservation depuis 1990.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Uherský Brod devint une ville royale le 29 octobre 1272. Le mécanisme de l’horloge de l’hôtel de ville, avec la figurine du Janek noir, date de 1723.",
    "imageAlt": "Place Masaryk et hôtel de ville historique d’Uherský Brod",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Uherský Brod – città reale e città di Comenius | Europe Explorer",
    "description": "Scopri Uherský Brod, il municipio storico, il museo di Comenius e la porta dei Carpazi Bianchi.",
    "kicker": "Città reale sull’antico confine tra Moravia e Ungheria",
    "lead": "Uherský Brod unisce la storia di una città reale medievale all’eredità di Jan Amos Comenius. La piazza storica, il municipio, il monastero e le chiese danno carattere a questo angolo della Moravia sud-orientale.",
    "support": "Esplora sulla mappa il centro storico, il Museo Jan Amos Comenius, l’osservatorio e i percorsi verso i Carpazi Bianchi.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da un guado fluviale a città reale",
    "story": "Uherský Brod è una delle località più antiche della Moravia sud-orientale. Il suo nome ricorda un guado sul fiume Olšava, vicino al quale nacque un insediamento sull’antico confine tra Moravia e Ungheria. Il 29 ottobre 1272 il re Přemysl Otakar II elevò Brod al rango di città reale e le concesse privilegi commerciali. In piazza Masaryk sorge il municipio, con la statuetta del cosiddetto Janek Nero. Secondo la leggenda, avvertì gli abitanti dell’attacco dei kuruci; il meccanismo dell’orologio risale al 1723. La città è legata anche a Jan Amos Comenius, la cui infanzia è associata alla regione; il museo locale è dedicato alla sua vita e alle sue opere. Il centro storico, con chiese, monastero, castello e resti delle fortificazioni, è zona di conservazione urbana dal 1990.",
    "factLabel": "Lo sapevi?",
    "fact": "Uherský Brod divenne città reale il 29 ottobre 1272. Il meccanismo dell’orologio del municipio, con la figura di Janek Nero, risale al 1723.",
    "imageAlt": "Piazza Masaryk e municipio storico di Uherský Brod",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Uherský Brod – koningsstad en stad van Comenius | Europe Explorer",
    "description": "Ontdek Uherský Brod, het historische stadhuis, het Comeniusmuseum en de Witte Karpaten.",
    "kicker": "Koningsstad aan de historische grens van Moravië en Hongarije",
    "lead": "Uherský Brod verbindt het verhaal van een middeleeuwse koningsstad met het erfgoed van Jan Amos Comenius. Het historische plein, het stadhuis, het klooster en de kerken geven deze hoek van Zuidoost-Moravië een eigen karakter.",
    "support": "Ontdek op de kaart het historische centrum, het Jan Amos Comeniusmuseum, de sterrenwacht en routes richting de Witte Karpaten.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van rivierdoorwaadbare plaats tot koningsstad",
    "story": "Uherský Brod is een van de oudste plaatsen in Zuidoost-Moravië. De naam verwijst naar een doorwaadbare plaats in de rivier de Olšava, waar een nederzetting ontstond aan de historische grens tussen Moravië en Hongarije. Op 29 oktober 1272 verhief koning Přemysl Otakar II Brod tot koninklijke stad en verleende hij handelsprivileges. Op het Masarykplein staat het stadhuis met het beeldje van de Zwarte Janek. Volgens de legende waarschuwde hij de inwoners voor een aanval van de Koeroetsi; het uurwerk dateert uit 1723. Uherský Brod is ook verbonden met Jan Amos Comenius, wiens jeugd met de streek wordt geassocieerd; het plaatselijke museum is aan zijn leven en werk gewijd. Het historische centrum met kerken, klooster, kasteel en resten van stadsmuren is sinds 1990 beschermd stadsgezicht.",
    "factLabel": "Wist je dat?",
    "fact": "Uherský Brod werd op 29 oktober 1272 een koninklijke stad. Het uurwerk van het stadhuis met de figuur van de Zwarte Janek dateert uit 1723.",
    "imageAlt": "Het Masarykplein en het historische stadhuis in Uherský Brod",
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
    '<span aria-current="page">Uherský Brod</span></nav>'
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
      name: 'Uherský Brod',
      alternateName: ['Ungarisch Brod'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín District, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.024923, longitude: 17.647382 },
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
        { '@type': 'ListItem', position: 3, name: 'Uherský Brod', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-uhersky-brod')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Uherský Brod</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3264" height="2176" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
