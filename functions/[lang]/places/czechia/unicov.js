import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/unicov'
const CENTER = { lat: '49.7709167', lon: '17.1214361', zoom: '16' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Uni%C4%8Dov_-_Townhall.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Uničov_-_Townhall.jpg',
  author: 'Radek Bartoš',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  "cs": "Střední Morava",
  "de": "Mittelmähren",
  "en": "Central Moravia",
  "es": "Moravia Central",
  "fr": "Moravie centrale",
  "it": "Moravia centrale",
  "nl": "Centraal-Moravië"
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Uničov – královské město s Medelskou bránou a gotickými kořeny | Europe Explorer",
    "description": "Poznejte Uničov, jedno z nejstarších královských měst Moravy. Objevte historickou radnici, Medelskou bránu, městské hradby i příběh založení kolem roku 1213.",
    "kicker": "Středověké královské město severní Moravy",
    "lead": "Uničov spojuje pravidelné historické jádro, výraznou radnici a dochovanou Medelskou bránu. Jeho příběh začíná kolem roku 1213, kdy se na severu Hané rodilo nové královské město.",
    "support": "Další zajímavosti Uničova a okolní krajiny najdete na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které si uchovalo středověký půdorys",
    "story": "Uničov vznikl kolem roku 1213 z vůle moravského markraběte Vladislava Jindřicha, bratra Přemysla Otakara I. Město mělo podpořit osídlení severní Moravy a využít očekávaná ložiska stříbra. Zakládací listina se nedochovala; listina z roku 1223 potvrzuje, že král Přemysl Otakar I. udělil obyvatelům městská práva. Uničov patřil k prvním moravským městům založeným podle magdeburského práva. Historickému centru dominuje radnice s věží na rozlehlém Masarykově náměstí. Z původních pěti bran se zachovala Medelská brána a části městského opevnění. K památkám patří gotický kostel Nanebevzetí Panny Marie, bývalý minoritský klášter s kostelem Povýšení svatého Kříže a barokní Mariánský sloup. Muzeum U Vodní branky přibližuje místní dějiny i každodenní život obyvatel.",
    "factLabel": "Věděli jste?",
    "fact": "Uničov vznikl kolem roku 1213 a listina z roku 1223 potvrzuje jeho městská práva. Patří tak k nejstarším písemně doloženým městským příběhům na Moravě.",
    "imageAlt": "Historická radnice s věží na Masarykově náměstí v Uničově",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Uničov – königliche Stadt mit Medeltor und mittelalterlichem Erbe | Europe Explorer",
    "description": "Entdecken Sie Uničov, eine der ältesten Königsstädte Mährens, mit Rathaus, Medeltor, Stadtbefestigung und seiner Gründungsgeschichte um 1213.",
    "kicker": "Eine mittelalterliche Königsstadt in Nordmähren",
    "lead": "Uničov verbindet einen planmäßigen historischen Stadtkern, das markante Rathaus und das erhaltene Medeltor. Seine Geschichte beginnt um 1213, als im Norden der Hanna eine neue Königsstadt entstand.",
    "support": "Weitere Sehenswürdigkeiten in Uničov und seiner Umgebung finden Sie auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit mittelalterlichem Grundriss",
    "story": "Uničov entstand um 1213 auf Initiative des mährischen Markgrafen Vladislav Heinrich, des Bruders von Přemysl Otakar I. Die Stadt sollte die Besiedlung Nordmährens fördern und mögliche Silbervorkommen erschließen. Die Gründungsurkunde ist nicht erhalten; ein Dokument von 1223 belegt, dass König Přemysl Otakar I. den Einwohnern Stadtrechte bestätigte. Uničov gehörte zu den ersten mährischen Städten nach Magdeburger Recht. Das historische Zentrum prägt das Rathaus mit seinem Turm am weiten Masaryk-Platz. Von den einst fünf Stadttoren blieb das Medeltor erhalten, daneben sind Teile der Befestigung sichtbar. Zu den wichtigsten Bauwerken zählen die gotische Mariä-Himmelfahrt-Kirche, die ehemalige Minoritenanlage mit der Kirche zur Kreuzerhöhung und die barocke Mariensäule.",
    "factLabel": "Schon gewusst?",
    "fact": "Uničov wurde um 1213 gegründet. Eine Urkunde von 1223 bestätigt seine Stadtrechte und gehört zu den frühen schriftlichen Zeugnissen der Stadtgeschichte Mährens.",
    "imageAlt": "Das historische Rathaus mit Turm am Masaryk-Platz in Uničov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Uničov – a royal town with a medieval gate and historic heart | Europe Explorer",
    "description": "Discover Uničov, one of Moravia’s oldest royal towns, with its town hall, Medel Gate, surviving fortifications and origins around 1213.",
    "kicker": "A medieval royal town in northern Moravia",
    "lead": "Uničov brings together a planned historic centre, a landmark town hall and the surviving Medel Gate. Its story begins around 1213, when a new royal town took shape in the northern Haná region.",
    "support": "Explore more places in Uničov and its surroundings on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town that preserves its medieval plan",
    "story": "Uničov took shape around 1213 under Vladislav Henry, Moravian margrave and brother of Přemysl Otakar I. The new settlement was intended to encourage colonisation in northern Moravia and develop expected silver resources. Its foundation charter has not survived; a document from 1223 records King Přemysl Otakar I confirming the town’s rights. Uničov was among the first Moravian towns organised under Magdeburg law. Today, the historic centre is anchored by the town hall and its tower on spacious Masaryk Square. Of the five gates that once controlled entry through the walls, only Medel Gate survives, alongside fragments of the fortifications. The gate still marks the old entrance to the medieval town.",
    "factLabel": "Did you know?",
    "fact": "Uničov was founded around 1213, and a charter from 1223 confirms its town privileges, making it one of Moravia’s earliest well-documented urban foundations.",
    "imageAlt": "Historic town hall and tower on Masaryk Square in Uničov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Uničov – ciudad real con puerta medieval y centro histórico | Europe Explorer",
    "description": "Descubre Uničov, una de las ciudades reales más antiguas de Moravia, con su ayuntamiento, la puerta de Medel y restos de las murallas.",
    "kicker": "Una ciudad real medieval en el norte de Moravia",
    "lead": "Uničov reúne un centro histórico de trazado regular, un ayuntamiento monumental y la puerta de Medel conservada. Su historia comienza hacia 1213, cuando nació una nueva ciudad real al norte de Haná.",
    "support": "Descubre más lugares de Uničov y sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad que conserva su trazado medieval",
    "story": "Uničov surgió hacia 1213 por iniciativa de Vladislav Jindřich, margrave de Moravia y hermano de Přemysl Otakar I. La ciudad debía impulsar la colonización del norte de Moravia y aprovechar los posibles yacimientos de plata. La carta original no se conserva; un documento de 1223 confirma que el rey ratificó los derechos urbanos. Uničov fue una de las primeras ciudades moravas organizadas según el derecho de Magdeburgo. El centro histórico está presidido por el ayuntamiento y su torre, junto a la amplia plaza Masaryk. De las cinco puertas de las antiguas fortificaciones solo se conserva la puerta de Medel, además de fragmentos de las murallas. La puerta sigue marcando la antigua entrada medieval.",
    "factLabel": "¿Sabías que…?",
    "fact": "Uničov fue fundado hacia 1213 y una carta de 1223 confirma sus derechos urbanos, entre los testimonios más antiguos de la historia municipal de Moravia.",
    "imageAlt": "El ayuntamiento histórico y su torre en la plaza Masaryk de Uničov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Uničov – cité royale, porte médiévale et patrimoine historique | Europe Explorer",
    "description": "Découvrez Uničov, l’une des plus anciennes villes royales de Moravie, son hôtel de ville, la porte de Medel et les vestiges des fortifications.",
    "kicker": "Une cité royale médiévale du nord de la Moravie",
    "lead": "Uničov associe un centre historique au plan régulier, un hôtel de ville remarquable et la porte de Medel conservée. Son histoire commence vers 1213, avec la naissance d’une nouvelle cité royale au nord de Haná.",
    "support": "Découvrez d’autres lieux d’Uničov et de ses environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville qui a gardé son plan médiéval",
    "story": "Uničov se développa vers 1213 à l’initiative de Vladislav Jindřich, margrave de Moravie et frère de Přemysl Otakar Ier. La ville devait favoriser le peuplement du nord de la Moravie et exploiter les gisements d’argent espérés. L’acte de fondation a disparu ; un document de 1223 confirme les droits urbains accordés par le roi. Uničov fut l’une des premières villes moraves organisées selon le droit de Magdebourg. Aujourd’hui, l’hôtel de ville et sa tour dominent la vaste place Masaryk. Des cinq portes de l’ancienne enceinte, seule la porte de Medel subsiste, avec des fragments des remparts. Parmi les monuments figurent l’église gothique de l’Assomption, l’ancien ensemble des frères mineurs avec l’église de l’Exaltation de la Sainte-Croix et la colonne mariale baroque.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée vers 1213, Uničov voit ses privilèges urbains confirmés par un acte de 1223, l’un des premiers témoignages écrits de son histoire.",
    "imageAlt": "L’hôtel de ville historique et sa tour sur la place Masaryk à Uničov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Uničov – città reale, porta medievale e centro storico | Europe Explorer",
    "description": "Scopri Uničov, una delle più antiche città reali della Moravia, con il municipio, la porta di Medel e i resti delle fortificazioni.",
    "kicker": "Una città reale medievale nella Moravia settentrionale",
    "lead": "Uničov riunisce un centro storico dalla pianta regolare, un municipio monumentale e la porta di Medel ancora conservata. La sua storia inizia intorno al 1213, quando nacque una nuova città reale a nord della regione di Haná.",
    "support": "Scopri altri luoghi di Uničov e dei suoi dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città che conserva la pianta medievale",
    "story": "Uničov nacque intorno al 1213 per iniziativa di Vladislav Jindřich, margravio di Moravia e fratello di Přemysl Otakar I. La città doveva favorire il popolamento della Moravia settentrionale e sfruttare i giacimenti d’argento attesi. L’atto originario non è sopravvissuto; un documento del 1223 conferma i diritti urbani concessi dal re. Uničov fu una delle prime città morave organizzate secondo il diritto di Magdeburgo. Il centro storico è dominato dal municipio con la sua torre, affacciato sull’ampia piazza Masaryk. Delle cinque porte della città fortificata è rimasta soltanto la porta di Medel, insieme a tratti delle mura. La porta segna ancora l'antico ingresso del centro storico di Uničov.",
    "factLabel": "Lo sapevi?",
    "fact": "Uničov fu fondata intorno al 1213 e un documento del 1223 conferma i suoi privilegi urbani, tra le prime testimonianze scritte della storia cittadina in Moravia.",
    "imageAlt": "Il municipio storico con la torre sulla piazza Masaryk a Uničov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Uničov – koningsstad met middeleeuwse stadspoort en historisch centrum | Europe Explorer",
    "description": "Ontdek Uničov, een van de oudste koningssteden van Moravië, met het stadhuis, de Medelpoort en overblijfselen van de stadsmuren.",
    "kicker": "Een middeleeuwse koningsstad in Noord-Moravië",
    "lead": "Uničov combineert een regelmatig historisch stratenplan, een markant stadhuis en de bewaard gebleven Medelpoort. Het verhaal begint rond 1213, toen in het noorden van Haná een nieuwe koningsstad ontstond.",
    "support": "Ontdek meer bezienswaardigheden in Uničov en omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad met een bewaard middeleeuws stratenplan",
    "story": "Uničov ontstond rond 1213 op initiatief van Vladislav Jindřich, markgraaf van Moravië en broer van Přemysl Otakar I. De stad moest de vestiging van bewoners in Noord-Moravië stimuleren en verwachte zilvervoorraden benutten. De oorspronkelijke stichtingsakte is niet bewaard gebleven; een oorkonde uit 1223 bevestigt de eerder verleende stadsrechten. Uničov was een van de eerste Moravische steden volgens het Maagdenburgse recht. Het historische centrum wordt beheerst door het stadhuis met zijn toren aan het ruime Masarykplein. Van de vijf stadspoorten is alleen de Medelpoort bewaard gebleven, naast delen van de stadsmuren. De poort markeert nog altijd de oude toegang tot de stad. De muren herinneren aan de middeleeuwen.",
    "factLabel": "Wist je dat?",
    "fact": "Uničov werd rond 1213 gesticht. Een oorkonde uit 1223 bevestigt de stadsrechten en vormt een vroeg schriftelijk bewijs van de stedelijke geschiedenis van Moravië.",
    "imageAlt": "Het historische stadhuis met toren aan het Masarykplein in Uničov",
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
    '<span aria-current="page">Uničov</span></nav>'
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
      name: 'Uničov',
      alternateName: ['Uničov', 'Mährisch Neustadt', 'Neustadt in Mähren'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Olomouc District, Olomouc Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.7016, longitude: 17.0752 },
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
        { '@type': 'ListItem', position: 3, name: 'Uničov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-unicov')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Uničov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1600" height="1200" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
